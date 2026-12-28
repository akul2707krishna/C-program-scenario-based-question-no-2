#include <stdio.h>

float calculateBill(int units)
{
    if (units <= 100)
        return units * 5.0f;

    return (100 * 5.0f) + ((units - 100) * 8.0f);
}

int main(void)
{
    int units;
    float bill;

    printf("Enter electricity units consumed: ");

    if (scanf("%d", &units) != 1 || units < 0)
    {
        printf("Invalid input. Please enter a non-negative whole number.\n");
        return 1;
    }

    bill = calculateBill(units);

    printf("Electricity Bill = Rs. %.2f\n", bill);
    return 0;
}
