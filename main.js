export async function createSurvey(surveyData) {
  let res;
  try {
    res = await fetch('https://learn.codeit.kr/api/color-surveys', {
      method: 'POST',
      body: JSON.stringify(surveyData),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error(error);
    throw new Error('네트워크 전송 중 오류 발생');
  }

  if (!res.ok) {
    throw new Error('생성 오류 발생');
  }

  let data;
  try {
    data = await res.json();
  } catch (error) {
    console.error(error);
    throw new Error(
      'JSON 파싱 중 오류 발생 (리스폰스 바디가 JSON 형식이 아닌 경우)'
    );
  }
  return data;
}

const data = await createSurvey({
  mbti: 'ENFP',
  colorCode: '#ABCDEF',
  password: '0000',
});
console.log(data);