import { useState } from 'react'

export default function AIJobMatchingHomepage() {
  const [recommendType, setRecommendType] = useState('훈련생 기반 공고 추천')
  const [selectedStudent, setSelectedStudent] = useState('강원빈')
  const [selectedCompany, setSelectedCompany] = useState('(주)다우기술')
  const [showResult, setShowResult] = useState(false)
  const [loading, setLoading] = useState(false)

  const students = [
    '문주연','박동훈','박지수','서준석','강원빈','공현지','금선화','김민지','김영래','김예지',
    '금은영','박수범','권준혁','김어진','김혜빈','민경은','박은빈','배정인','손민우','강찬미',
    '권서연','김규원','김시언','김예원','김은채','박재영','강다영','강가영','김준우','노윤재'
  ]

  const companyPool = [
    '이스트소프트',
    '(주)다우기술',
    '와이즈와이어즈',
    '주식회사 에스온시스템',
    '주식회사 이이티웍스'
  ]

  const recommendationData = {
    '강원빈': [
      {
        company: '(주)다우기술',
        job: '백엔드 개발자',
        score: '97%',
        reasons: [
          'Java/Spring Boot 경험 보유',
          'REST API 개발 경험',
          '백엔드 프로젝트 수행 경험'
        ]
      },
      {
        company: '주식회사 에스온시스템',
        job: '시스템 개발자',
        score: '92%',
        reasons: [
          'DB 설계 경험 보유',
          '서버 개발 경험 존재',
          '기술스택 유사도 높음'
        ]
      },
      {
        company: '와이즈와이어즈',
        job: 'QA 자동화',
        score: '88%',
        reasons: [
          '프로젝트 테스트 경험',
          '협업 프로젝트 수행',
          '실무 적응 가능성 우수'
        ]
      }
    ],

    '김민지': [
      {
        company: '이스트소프트',
        job: '프론트엔드 개발자',
        score: '96%',
        reasons: [
          'React 및 Vue 활용 경험',
          'UI 개발 프로젝트 수행',
          '웹 퍼블리싱 가능'
        ]
      },
      {
        company: '주식회사 이이티웍스',
        job: '웹 서비스 개발',
        score: '90%',
        reasons: [
          'JavaScript 활용 능력',
          '반응형 웹 구현 경험',
          '협업 프로젝트 경험'
        ]
      },
      {
        company: '와이즈와이어즈',
        job: '서비스 운영',
        score: '85%',
        reasons: [
          '웹 프로젝트 경험 보유',
          '기술스택 적합도 우수',
          '프로젝트 참여 경험 존재'
        ]
      }
    ]
  }

  const companyRecommendations = {
    '이스트소프트': [
      {
        name: '김민지',
        score: '96%',
        reasons: [
          'React 및 Vue 활용 경험',
          '프론트엔드 프로젝트 수행',
          'UI 개발 역량 우수'
        ]
      },
      {
        name: '박지수',
        score: '92%',
        reasons: [
          '웹 디자인 경험 보유',
          'JavaScript 활용 능력',
          '반응형 웹 구현 가능'
        ]
      },
      {
        name: '강다영',
        score: '89%',
        reasons: [
          'React 프로젝트 경험',
          '웹 서비스 개발 가능',
          '협업 프로젝트 수행'
        ]
      }
    ],

    '(주)다우기술': [
      {
        name: '강원빈',
        score: '97%',
        reasons: [
          'Java/Spring Boot 경험',
          'REST API 개발 가능',
          '백엔드 프로젝트 수행'
        ]
      },
      {
        name: '박수범',
        score: '94%',
        reasons: [
          'Spring Boot 활용 경험',
          'DB 설계 경험',
          '서버 개발 가능'
        ]
      },
      {
        name: '김준우',
        score: '91%',
        reasons: [
          'Java 기반 프로젝트 경험',
          'API 개발 가능',
          '기술스택 적합도 우수'
        ]
      }
    ],

    '와이즈와이어즈': [
      {
        name: '문주연',
        score: '95%',
        reasons: [
          '테스트 프로젝트 경험',
          '웹 서비스 이해도 우수',
          '협업 경험 보유'
        ]
      },
      {
        name: '권서연',
        score: '91%',
        reasons: [
          '문서화 경험 우수',
          '서비스 운영 이해도 높음',
          '프로젝트 수행 경험'
        ]
      },
      {
        name: '김예원',
        score: '88%',
        reasons: [
          '데이터 관리 경험',
          'QA 직무 적합도 우수',
          '업무 수행 능력 보유'
        ]
      }
    ],

    '주식회사 에스온시스템': [
      {
        name: '박동훈',
        score: '96%',
        reasons: [
          '시스템 개발 경험',
          'Java 활용 가능',
          'DB 설계 역량 보유'
        ]
      },
      {
        name: '배정인',
        score: '92%',
        reasons: [
          'Spring 프로젝트 수행',
          'API 개발 경험',
          '서버 운영 가능'
        ]
      },
      {
        name: '박재영',
        score: '89%',
        reasons: [
          '백엔드 개발 경험',
          '프로젝트 협업 경험',
          '기술 적합도 우수'
        ]
      }
    ],

    '주식회사 이이티웍스': [
      {
        name: '김혜빈',
        score: '94%',
        reasons: [
          'Vue 기반 프로젝트 경험',
          '웹 UI 개발 가능',
          '서비스 개발 경험'
        ]
      },
      {
        name: '노윤재',
        score: '90%',
        reasons: [
          'React 활용 경험',
          '프론트엔드 개발 가능',
          '프로젝트 수행 경험'
        ]
      },
      {
        name: '손민우',
        score: '87%',
        reasons: [
          '웹 서비스 개발 경험',
          'JavaScript 활용 가능',
          '기술 이해도 우수'
        ]
      }
    ]
  }

  const jobs = recommendationData[selectedStudent] || []
  const companyStudents = companyRecommendations[selectedCompany] || []

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold mb-3">
            AI 채용 추천 시스템
          </h1>

          <p className="text-gray-600 text-lg">
            훈련생 이력서와 채용공고를 분석하여 AI 기반 추천 결과를 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-3xl shadow-lg p-6 h-fit">
            <h2 className="text-2xl font-bold mb-6">
              추천 설정
            </h2>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                추천 방식
              </label>

              <select
                className="w-full border rounded-xl p-3"
                value={recommendType}
                onChange={(e) => setRecommendType(e.target.value)}
              >
                <option>훈련생 기반 공고 추천</option>
                <option>공고 기반 훈련생 추천</option>
              </select>
            </div>

            {recommendType === '훈련생 기반 공고 추천' ? (
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  훈련생 선택
                </label>

                <select
                  className="w-full border rounded-xl p-3"
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                >
                  {students.map((student, idx) => (
                    <option key={idx}>{student}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  기업 선택
                </label>

                <select
                  className="w-full border rounded-xl p-3"
                  value={selectedCompany}
                  onChange={(e) => setSelectedCompany(e.target.value)}
                >
                  {companyPool.map((company, idx) => (
                    <option key={idx}>{company}</option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={() => {
                setLoading(true)

                setTimeout(() => {
                  setLoading(false)
                  setShowResult(true)
                }, 1000)
              }}
              className="w-full bg-black text-white rounded-2xl py-3 text-lg font-semibold"
            >
              {loading ? 'AI 분석중...' : '추천 시작'}
            </button>
          </div>

          <div className="lg:col-span-3 space-y-6">

            {!showResult ? (
              <div className="bg-white rounded-3xl shadow-lg p-20 text-center">
                <div className="text-6xl mb-6">🤖</div>

                <h2 className="text-3xl font-bold mb-4">
                  AI 추천 대기중
                </h2>

                <p className="text-gray-600 text-lg">
                  추천 방식을 선택한 후 추천 시작 버튼을 눌러주세요.
                </p>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-3xl shadow-lg p-6">
                  <h2 className="text-3xl font-bold mb-2">
                    {recommendType === '훈련생 기반 공고 추천'
                      ? `${selectedStudent} 님 추천 채용공고 TOP 3`
                      : `${selectedCompany} 추천 훈련생 TOP 3`}
                  </h2>

                  <p className="text-gray-600">
                    AI 기반 기술스택 및 직무 유사도 분석 결과입니다.
                  </p>
                </div>

                {recommendType === '훈련생 기반 공고 추천' ? (
                  jobs.map((job, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-3xl shadow-lg p-7"
                    >
                      <div className="flex justify-between items-center mb-5">
                        <div>
                          <h3 className="text-2xl font-bold">
                            {index + 1}. {job.company}
                          </h3>

                          <p className="text-gray-600 mt-2">
                            직무 : {job.job}
                          </p>
                        </div>

                        <div className="bg-black text-white px-6 py-3 rounded-2xl text-xl font-bold">
                          {job.score}
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {job.reasons.map((reason, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2 text-gray-700"
                          >
                            <span>✔</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                ) : (
                  companyStudents.map((student, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-3xl shadow-lg p-7"
                    >
                      <div className="flex justify-between items-center mb-5">
                        <div>
                          <h3 className="text-2xl font-bold">
                            {index + 1}. {student.name}
                          </h3>

                          <p className="text-gray-600 mt-2">
                            추천 직무 적합 인재
                          </p>
                        </div>

                        <div className="bg-black text-white px-6 py-3 rounded-2xl text-xl font-bold">
                          {student.score}
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {student.reasons.map((reason, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2 text-gray-700"
                          >
                            <span>✔</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
