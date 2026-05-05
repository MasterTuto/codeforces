import math

n = int(input())
arr = list(map(int, input().split(" ")))

minmax_sum = [0, 0]
li,ri = 0, n-1

for turn in range(n):
    turn = turn % 2
    if arr[li] >= arr[ri]:
        minmax_sum[turn] += arr[li]
        li += 1
    else:
        minmax_sum[turn] += arr[ri]
        ri -= 1

print(minmax_sum[0], minmax_sum[1])
