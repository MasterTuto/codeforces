t = int(input())

for _ in range(t):
    s = map(int, input())
    fp = sum(next(s) for _ in range(3))
    lp = sum(next(s) for _ in range(3))

    print('YES' if fp == lp else 'NO')
