#!/usr/bin/env python3
"""Export the 17 Dec 2026 FxTESO calm vs fan figure-8 flights for the site's charts.

Reuses the loaders of fxteso_ibvs_experiments/analysis/hw/fig_mission.py, so the numbers match the paper figures.
Reads the bags only. Run with ROS sourced:
    source /opt/ros/jazzy/setup.bash && source ~/Robotics/fxteso_ibvs/install/setup.bash
    python3 scripts/export-fxteso.py
"""
import json
import os
import sys
import tempfile

import numpy as np

EXP = os.path.expanduser(os.environ.get('FXTESO_EXP', '~/Robotics/fxteso_ibvs_experiments'))
BAGS = os.path.expanduser(os.environ.get('FXTESO_BAGS', '~/Robotics/fxteso_ibvs/bags/hw_20261217'))
sys.path.insert(0, os.path.join(EXP, 'analysis', 'hw'))
import fig_mission as M  # noqa: E402

RUNS = [('calm', 'dingo_20261217_145020', 'flight_20261217_144830', []),
        ('fan', 'dingo_20261217_142329', 'flight_20261217_142137', [(34.0, 'fan on')])]
DT = 0.2  # s between exported samples
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'data', 'fxteso-mission.json')


def at(t, v, grid):
    return np.round(np.interp(grid, t, v), 3).tolist()


def main():
    tmp = tempfile.mkdtemp()
    data = {}
    for key, dingo, flight, marks in RUNS:
        e = M.F.TargetExp(key, os.path.join(BAGS, dingo), os.path.join(BAGS, flight), os.path.join(tmp, key), full=True)
        e.mph = M.mission_phases(e)
        t, x, y, *_ = e.vicon()
        grid = np.arange(0, e.T, DT)
        off = np.hypot(x, y) * 100
        tw, pc, _, tx, ty, *_ = e.camera_world()
        tf, *_, lf = e.lock()
        drops = tf[~lf]
        data[key] = {
            'T': round(float(e.T), 1),
            'phases': [[n, round(float(a), 1), round(float(b), 1)] for n, a, b in e.mph],
            'marks': [[m, s] for m, s in marks],
            't': np.round(grid, 1).tolist(),
            'offset_cm': np.round(np.interp(grid, t, off), 1).tolist(),
            'drone': [at(tw, pc[:, 0], grid), at(tw, pc[:, 1], grid)],
            'marker': [at(tw, tx, grid), at(tw, ty, grid)],
            'dropouts': sorted({round(float(d), 1) for d in drops}),
        }
        print(key, 'T', e.T, 'phases', e.mph, 'samples', len(grid), 'dropout samples', len(drops))
    with open(OUT, 'w') as fh:
        json.dump(data, fh, separators=(',', ':'))
    print('->', os.path.abspath(OUT))


if __name__ == '__main__':
    main()
