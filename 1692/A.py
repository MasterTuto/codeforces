t = int(input())
for _ in range(t):
    ns = map(int, input().split(" "))
    a = next(ns)
    p = 0
    for _ in range(3):
        if next(ns) > a:
            p += 1
    print(p)
