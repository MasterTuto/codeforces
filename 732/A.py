k, r = map(int, input().split(" "))

for i in range(1, 10):
    if ((k * i) - r) % 10 == 0:
        print(i)
        break
    elif (k * i) % 10 == 0:
        print(i)
        break
else:
    print(10)
