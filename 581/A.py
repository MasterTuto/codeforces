a, b = map(int, input().split(" "))

mi = min((a, b))


x = 0
if a < b:
    x = a
    b -= a
    a = 0
else:
    x = b
    a -= b
    b = 0


print(x, a // 2 + b // 2)

