/**
 * 세포 수 및 희석 계산 함수 (v36 Lite 로직 기반)
 * @param {Object} data - 입력 데이터 객체
 * @returns {Object} - 계산 결과 객체
 */
function calculateCellCounter(data) {
    const {
        count1, count2, count3, count4, // 4구역 세포 수
        dilution,                       // 희석 배수 (기본값 2)
        currentVol,                     // 현재 총 부피 (mL)
        targetCells                     // 분주 목표 세포 수 (ex: 100000)
    } = data;

    // 1. 평균 세포 수 계산
    const averageCount = (count1 + count2 + count3 + count4) / 4;

    // 2. 세포 농도 계산 (cells/mL)
    // 공식: 평균 * 희석배수 * 10^4
    const concentration = averageCount * dilution * 10000;

    // 3. 총 세포 수 계산
    const totalCells = concentration * currentVol;

    // 4. 분주(Seeding)를 위한 계산
    // 필요한 세포 현탁액 부피 (mL) = 목표 세포 수 / 농도
    let requiredSuspensionVol = 0;
    if (concentration > 0) {
        requiredSuspensionVol = targetCells / concentration;
    }

    return {
        averageCount: averageCount.toFixed(2),
        concentration: concentration.toLocaleString(), // 천단위 콤마
        totalCells: totalCells.toLocaleString(),
        requiredVol: requiredSuspensionVol.toFixed(4), // 소수점 4자리까지 (mL 단위이므로)
        requiredVolUl: (requiredSuspensionVol * 1000).toFixed(2) // uL 단위 변환
    };
}