async function daleAlFetch(dateRange='2025-07,2025-12', regionId=13) {
    try {
        const response = await fetch(`http://localhost:3802/1.0/infoinmobiliario/chart/market/sale-price/ufm2?regionId=${regionId}&dateRange=${dateRange}`, {
            headers: {
                'Authorization': 'Bearer eyJraWQiOiI0aTJFNEUzWGJSV3Q0UDdyUXFMZkZhaWRzam9wdW8xMnE4aENHYXExMW13PSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiI4MmZmNWYxNi04MGQ2LTRkOWYtOTJmOC0yZDM3YzMwMTBkYjQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfc3U0dEdJQkRjIiwiY29nbml0bzp1c2VybmFtZSI6IjgyZmY1ZjE2LTgwZDYtNGQ5Zi05MmY4LTJkMzdjMzAxMGRiNCIsImF1ZCI6IjIyNHRubmg1YnRzc2ttZGw5YTcyb3VsY284IiwiZXZlbnRfaWQiOiI0MTU1ZWI1Mi1kN2EzLTRmYWUtOWIzYy00OGJkNzdmM2U4YTUiLCJjdXN0b206bmFtZSI6IkluZm9Jbm1vYmlsaWFyaW8gVGVzdCIsInRva2VuX3VzZSI6ImlkIiwiYXV0aF90aW1lIjoxNzU5MzIzNDIxLCJleHAiOjE3NTkzMzk2MjEsImN1c3RvbTpyb2xlIjoiTVM0NExqQXVNekF3TURNM016TXhOekV1TUE9PSIsImlhdCI6MTc1OTMyMzQyMiwiY3VzdG9tOnJ1dFVzZXIiOiIxMTExMTExMS0xIiwiZW1haWwiOiJwYXhveW9zNjYxQGNvZHZlcnRzLmNvbSJ9.lRM8_uTowjEh6zrppN5o0wgV2BRuEXFT7_UFBYVW0s3rnpgZ-4X4YbPoHGjiqBj4DyicARNXsqFf9WBqr-p_KOcnohrMUNoYnWPHHSwYZCqGtJLU4Nvcwup6fs8Ys1uPWUaQEFQjzywtydh2cjuoHht1-6DCe3r38qGb_JL0SY5h2wKsJnBT6aqKxxtjvBcZ4eHDmvpVXyNIUWRQuiD6ziBdNTxgm6Sz-VAK-nvOsArXiRnBlkb4L5Yl3n6pn2L53ZCLI0qcXoNLSqNDNdG_g9eGL8EbzcLG4yW3LT-cfaccc-3_DJL6bKTerVRkmxQLBYfWuC08wHQqJTXBUT893w'
            }
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return null;
    }
}
function emularEsperaAPI(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Función principal
async function main() {

    const dateRangeArray=[
        ['2024-03,2025-06', 2],
        ['2024-04,2025-08', 2],
        ['2024-05,2025-12', 2],
    ]

    // console.log(`-------------------------------- 1 --------------------------------`)
    // const [dateRange, regionId] = dateRangeArray[0];
    // const data1 = await Promise.all([
    //     daleAlFetch(dateRangeArray[0][0], dateRangeArray[0][1]), 
    //     daleAlFetch(dateRangeArray[1][0], dateRangeArray[1][1]), 
    //     daleAlFetch(dateRangeArray[2][0], dateRangeArray[2][1])
    // ]);
    // console.log(`-------------------------------- 1 --------------------------------`)
    // console.log({data1})

    for (let i = 1; i <= 3; i++) {
        console.log(`-------------------------------- ${i} --------------------------------`)
        const [dateRange, regionId] = dateRangeArray[i-1];
        const data = await Promise.all([daleAlFetch(dateRange, regionId), daleAlFetch(dateRange, regionId), daleAlFetch(dateRange, regionId)]);
        console.log({ data });
        console.log(`-------------------------------- ${i} --------------------------------`)
        await emularEsperaAPI(2000)
    }
}

main();
