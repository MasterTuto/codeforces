ns = list(map(int, input().split(' ')))
sns = sorted(ns)
a = sns[3] - sns[0]
b = sns[3] - sns[1]
c = sns[3] - sns[2]

print(a, b, c)



