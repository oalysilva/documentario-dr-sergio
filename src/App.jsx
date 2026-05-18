import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
          <div className="container nav-container">
              <a href="#home" className="nav-logo">
                  <img src="/logo_dr_sergio.png" alt="Dr. Sérgio" className="nav-logo-img" />
                  <span className="logo-subtitle">Documentário</span>
              </a>
              <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  {isMenuOpen ? '✕' : '☰'}
              </button>
              <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                  <li><a href="#sobre" onClick={() => setIsMenuOpen(false)}>Sobre</a></li>
                  <li><a href="#projeto" onClick={() => setIsMenuOpen(false)}>O Projeto</a></li>
                  <li><a href="#equipe" onClick={() => setIsMenuOpen(false)}>Equipe</a></li>
                  <li><a href="#lancamento" onClick={() => setIsMenuOpen(false)}>Lançamento</a></li>
                  <li><a href="#apoio" onClick={() => setIsMenuOpen(false)}>Apoio</a></li>
                  <li><a href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</a></li>
              </ul>
          </div>
      </nav>

      <main>
          {/* HERO */}
          <section className="hero" id="home">
              <div className="hero-bg"></div>
              <div className="container">
                  <div className="hero-content">
                      <div className="hero-pre">Documentário</div>
                      <h1 style={{ display: 'none' }}>Dr. Sérgio</h1>
                      <img src="/logo_dr_sergio.png" alt="Dr. Sérgio" className="hero-logo" />
                      <p className="hero-subtitle">Um filme sobre memória, trajetória e pertencimento.</p>
                      <p className="hero-desc">A história de um homem que marcou a cidade da Lapa, preservada em falas inéditas do próprio Dr. Sérgio e conduzida por um olhar sensível sobre o passado, a cidade e o futuro.</p>
                      <div className="hero-buttons">
                          <a href="#projeto" className="btn btn-dark">Conheça o projeto ⟐</a>
                      </div>
                  </div>
              </div>
          </section>

          {/* QUOTE 1 */}
          <section className="quote-banner">
              <div className="container">
                  <h2 className="quote-text">"Um documentário sobre a memória de uma cidade e o legado de quem ajudou a preservá-la."</h2>
              </div>
          </section>

          {/* SOBRE */}
          <section id="sobre" className="content-section">
              <div className="container">
                  <h2 className="section-title">Sobre o documentário</h2>
                  <div className="project-text">
                      <p className="text-box">Dr. Sérgio é um documentário dirigido por Nádia Burda que resgata a trajetória de Sérgio Augusto Leoni, ex-prefeito da Lapa, vereador e uma das figuras mais importantes da preservação do patrimônio histórico da cidade.</p>
                      <p className="text-box">O filme traz depoimentos do próprio Dr. Sérgio, gravados em 2013 e preservados até hoje, revelando suas memórias, sua visão de cidade, sua atuação pública e sua profunda ligação com a história da Lapa.</p>
                      <p className="text-box">Mais do que revisitar fatos, o documentário propõe um encontro com a memória de um homem que ajudou a proteger parte essencial da identidade lapeana. É um filme para quem conviveu com ele, para quem ouviu falar de sua história e também para quem ainda vai descobrir a dimensão de sua importância.</p>
                  </div>
              </div>
          </section>

          {/* QUOTE 2 */}
          <section className="quote-banner" style={{background: 'transparent', borderTop: 'none'}}>
              <div className="container">
                  <h2 className="quote-text" style={{fontSize: '1.8rem'}}>"Quem abandona o passado perde as raízes da própria história."</h2>
              </div>
          </section>

          {/* PROJETO */}
          <section id="projeto" className="content-section" style={{background: 'rgba(228, 213, 193, 0.4)'}}>
              <div className="container">
                  <h2 className="section-title">O Projeto</h2>
                  <p style={{textAlign: 'center', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.4rem', color: 'var(--text-light)', marginBottom: '3rem', marginTop: '-2rem'}}>Um projeto guardado no tempo</p>
                  <div className="project-text">
                      <p className="text-box">A origem do documentário remonta a 2013, quando Nádia Burda e Douglas Coelho deram início ao projeto de registrar as falas de Dr. Sérgio.</p>
                      <p className="text-box">Na época, Nádia já tinha uma relação afetiva com aquela figura que fazia parte de sua memória desde a infância. Sua mãe trabalhou na Prefeitura da Lapa e, de forma respeitosa, chamava Sérgio Leoni de Doutor Sérgio. Foi dessa lembrança que nasceu o título do documentário.</p>
                      <p className="text-box">Ao lado de Douglas Coelho, Nádia iniciou as gravações com o próprio Dr. Sérgio em sua residência, dando origem a um material raro, íntimo e histórico. Essas imagens permaneceram preservadas por anos, aguardando o momento certo para serem retomadas.</p>
                      <p className="text-box">Em 2024, o projeto ganhou uma nova etapa. Foram realizadas gravações com Estela, a personagem mirim que aparece no filme, trazendo para a narrativa a inquietude, a inocência e a curiosidade de uma criança diante da história de um homem tão importante para a cidade.</p>
                      <p className="text-box">A finalização do documentário só se tornou possível graças à aprovação do projeto pela Lei Paulo Gustavo, que garantiu o incentivo necessário para concluir o material, realizar novas gravações e preparar seu lançamento.</p>
                  </div>
              </div>
          </section>

          {/* DESTAQUES DO PROJETO */}
          <section className="content-section">
              <div className="container">
                  <h2 className="section-title">Destaques do projeto</h2>
                  <div className="grid-4">
                      <div className="destaque-card">
                          <div className="card-icon">🎙️</div>
                          <h4 className="card-title">Depoimentos preservados</h4>
                          <p className="card-text">Registros originais com o próprio Dr. Sérgio, gravados em 2013 e mantidos com cuidado e respeito à sua história. Falas inéditas que revelam sua memória, suas convicções e sua visão sobre a Lapa.</p>
                      </div>
                      <div className="destaque-card">
                          <div className="card-icon">🏛️</div>
                          <h4 className="card-title">Memória e patrimônio</h4>
                          <p className="card-text">Um registro valioso sobre a trajetória de um homem que compreendeu a importância de preservar os casarões, as ruas, os documentos e os símbolos que formam a identidade lapeana.</p>
                      </div>
                      <div className="destaque-card">
                          <div className="card-icon">⚜️</div>
                          <h4 className="card-title">Olhar afetivo sobre a Lapa</h4>
                          <p className="card-text">O documentário nasce de uma relação real de memória, admiração e convivência. Por isso, revela não apenas fatos históricos, mas também lugares, afetos e lembranças que seguem vivos na cidade.</p>
                      </div>
                      <div className="destaque-card">
                          <div className="card-icon">👧</div>
                          <h4 className="card-title">Personagem mirim na narrativa</h4>
                          <p className="card-text">A presença de uma criança conduz parte do olhar do filme. Com sensibilidade, ela ajuda a aproximar passado e presente, criando uma ponte entre a memória de Dr. Sérgio e as novas gerações.</p>
                      </div>
                  </div>
              </div>
          </section>

          {/* A PERSONAGEM E O OLHAR & FALAS PRESERVADAS */}
          <section className="content-section" style={{borderTop: '1px solid var(--gold)'}}>
              <div className="container grid-2">
                  <div>
                      <h2 className="section-title" style={{justifyContent: 'flex-start', fontSize: '1.8rem'}}>A personagem e o olhar</h2>
                      <p className="text-box">No documentário, uma menina observa, escuta, pergunta e imagina.</p>
                      <p className="text-box">Interpretada por Estela, essa personagem representa a inquietude e a inocência de uma criança tentando entender a história de um homem que marcou profundamente sua cidade.</p>
                      <p className="text-box"><strong>Ela não aparece para explicar Dr. Sérgio. Ela aparece para procurar por ele.</strong></p>
                      <p className="text-box">Seu olhar percorre ruas, casas, lembranças e silêncios. Pela curiosidade da criança, o filme convida o público a redescobrir Sérgio Leoni e a própria história da Lapa com afeto, delicadeza e pertencimento.</p>
                      <p className="text-box" style={{fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontStyle: 'italic', color: 'var(--gold-dark)', marginTop: '2rem'}}>"É por meio dela que o afeto encontra a história, e a história encontra o futuro."</p>
                  </div>
                  <div>
                      <h2 className="section-title" style={{justifyContent: 'flex-start', fontSize: '1.8rem'}}>Falas preservadas</h2>
                      <p className="text-box">Nas entrevistas inéditas de 2013, Dr. Sérgio fala sobre sua trajetória, sua atuação pública, o tombamento do Centro Histórico, a saúde, a educação, a preservação patrimonial, a vida política e o futuro da Lapa.</p>
                      <p className="text-box">São falas de quem viveu a cidade intensamente. De quem tomou decisões, enfrentou resistências e deixou marcas que permanecem até hoje.</p>
                      <p className="text-box"><strong>Para quem conviveu com ele, o filme será reencontro.<br/>Para quem não foi contemporâneo, será descoberta.</strong></p>
                      <p className="text-box" style={{fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontStyle: 'italic', color: 'var(--gold-dark)', marginTop: '2rem'}}>"A história contada por quem ajudou a construí-la."</p>
                  </div>
              </div>
          </section>

          {/* DR SERGIO E A LAPA */}
          <section className="content-section" style={{background: 'rgba(228, 213, 193, 0.4)'}}>
              <div className="container">
                  <h2 className="section-title">Dr. Sérgio e a Lapa</h2>
                  <div className="project-text">
                      <p className="text-box">Sérgio Augusto Leoni foi vereador e prefeito da Lapa por três mandatos. Sua atuação foi decisiva para a preservação do Centro Histórico e para a valorização do patrimônio cultural da cidade.</p>
                      <p className="text-box">Dr. Sérgio entendia que preservar não era apenas manter prédios antigos em pé. Era proteger a memória, a identidade e a possibilidade de futuro de uma cidade.</p>
                      <p className="text-box">Ao longo de sua trajetória, reuniu documentos, livros, registros e histórias sobre a Lapa. Também defendeu a preservação dos casarões, das ruas, dos espaços públicos e dos símbolos que ajudam a contar quem somos.</p>
                      <p className="text-box">O documentário revisita essa história a partir de suas próprias palavras, revelando um homem público que pensava a cidade com firmeza, visão e profundo sentimento de pertencimento.</p>
                  </div>
              </div>
          </section>

          {/* QUOTE 3 */}
          <section className="quote-banner" style={{borderTop: 'none'}}>
              <div className="container">
                  <h2 className="quote-text" style={{fontSize: '1.8rem'}}>"A cidade que ele ajudou a preservar ainda guarda a sua presença."</h2>
              </div>
          </section>

          {/* LANÇAMENTO / TICKET */}
          <section id="lancamento" className="content-section">
              <div className="container">
                  <div className="ticket-wrapper">
                      <div className="ticket-left">
                          <div className="ticket-pre">Convite Especial</div>
                          <h2 className="ticket-title">Dr. Sérgio</h2>
                          <p style={{textAlign: 'center', fontSize: '0.9rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '2rem'}}>Lançamento Oficial do Documentário</p>
                          
                          <p className="text-box" style={{fontSize: '0.95rem'}}>Durante as comemorações do aniversário da cidade da Lapa, temos a honra de convidar você para o lançamento oficial do documentário Dr. Sérgio.</p>
                          <p className="text-box" style={{fontSize: '0.95rem'}}>Com direção de Nádia Burda, o filme traz depoimentos do próprio Dr. Sérgio, gravados em 2013 e preservados até hoje.</p>
                          <p className="text-box" style={{fontSize: '0.95rem'}}>Será uma noite de homenagem, reconhecimento e celebração da memória lapeana.</p>
                          
                          <p style={{textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 700, marginTop: '3rem'}}>SUA PRESENÇA SERÁ UMA HONRA.</p>
                          
                          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap'}}>
                              <a href="https://share.google/uy6ARIU39IVfFdrKw" target="_blank" rel="noopener noreferrer" className="btn btn-dark" style={{fontSize: '0.7rem'}}>Como Chegar 📍</a>
                          </div>
                      </div>
                      <div className="ticket-right">
                          <div className="ticket-date">12</div>
                          <div className="ticket-month">De Junho</div>
                          <div className="ticket-date">19</div>
                          <div className="ticket-month">Horas</div>
                          
                          <div style={{textAlign: 'center', marginTop: '1rem'}}>
                              <div style={{fontFamily: 'var(--font-serif)', fontSize: '1.2rem', letterSpacing: '0.05em', marginBottom: '0.5rem', lineHeight: 1.4}}>
                                  AUDITÓRIO DA SECRETARIA<br/>MUNICIPAL DE EDUCAÇÃO
                              </div>
                              <div style={{fontSize: '0.7rem', letterSpacing: '0.1em', color: '#AAA'}}>RUA BARÃO DO RIO BRANCO, Nº 1861<br/>CENTRO, LAPA - PR</div>
                          </div>
                      </div>
                  </div>
                  
                  <div style={{maxWidth: '800px', margin: '4rem auto 0', textAlign: 'center'}}>
                      <h2 className="section-title">Lançamento oficial</h2>
                      <p className="text-box">O documentário Dr. Sérgio será lançado durante as comemorações do aniversário da cidade da Lapa, em uma noite dedicada à memória, à história e ao legado de Sérgio Augusto Leoni.</p>
                      <p className="text-box">A sessão acontece no auditório da Secretaria Municipal de Educação, reunindo convidados, equipe, apoiadores e pessoas que, de alguma forma, fazem parte dessa história.</p>
                      <p className="text-box">Mais do que uma exibição, o lançamento será um encontro entre a cidade e sua memória. Uma oportunidade de ouvir novamente a voz de Dr. Sérgio e reconhecer a importância de preservar aquilo que nos forma como comunidade.</p>
                  </div>
              </div>
          </section>

          {/* EQUIPE */}
          <section id="equipe" className="content-section" style={{background: 'rgba(228, 213, 193, 0.4)'}}>
              <div className="container">
                  <h2 className="section-title">Equipe do documentário</h2>
                  <img src="/DSC05165.jpg" alt="Equipe do Documentário" className="equipe-photo" />
                  <div className="grid-4">
                      <div className="team-member">
                          <div className="team-name">Alyson Silva</div>
                          <div className="team-role">Dir. Fotografia, Arte e Mkt</div>
                          <p className="text-box" style={{fontSize: '0.9rem', textAlign: 'left'}}>Alyson Silva entrou no projeto na etapa de retomada e finalização, contribuindo nas gravações atuais, na construção visual, na edição, na direção de arte e na estratégia de divulgação do documentário. Sua participação ajudou a aproximar o material preservado de 2013 da linguagem visual construída para esta nova etapa do filme.</p>
                      </div>
                      <div className="team-member">
                          <div className="team-name">Douglas Coelho</div>
                          <div className="team-role">Dir. de Fotografia e Edição</div>
                          <p className="text-box" style={{fontSize: '0.9rem', textAlign: 'left'}}>Douglas Coelho acompanha o projeto desde as primeiras gravações, realizadas em 2013. Ao lado de Nádia, participou da construção inicial do documentário e da preservação desse material ao longo dos anos. Sua atuação contribui para transformar as falas de Dr. Sérgio em um registro audiovisual de memória, história e pertencimento.</p>
                      </div>
                      <div className="team-member">
                          <div className="team-name">Estela</div>
                          <div className="team-role">Atriz Mirim</div>
                          <p className="text-box" style={{fontSize: '0.9rem', textAlign: 'left'}}>Estela interpreta a menina que atravessa o documentário com curiosidade, leveza e inocência. Sua personagem representa o olhar de uma criança tentando compreender a história de Dr. Sérgio e a importância de sua presença para a cidade da Lapa.</p>
                      </div>
                      <div className="team-member">
                          <div className="team-name">Nádia Burda</div>
                          <div className="team-role">Direção e Roteiro</div>
                          <p className="text-box" style={{fontSize: '0.9rem', textAlign: 'left'}}>Nádia Burda está à frente do projeto desde sua origem, em 2013. Sua relação com Dr. Sérgio nasce de uma memória afetiva ligada à infância, à cidade e aos espaços por onde ele circulava. É a partir desse olhar pessoal, sensível e histórico que o documentário ganha forma.</p>
                      </div>
                  </div>
              </div>
          </section>

          {/* APOIO E REALIZAÇÃO */}
          <section id="apoio" className="content-section">
              <div className="container">
                  <h2 className="section-title">Apoio e realização</h2>
                  <div className="project-text">
                      <p className="text-box">A finalização e o lançamento do documentário Dr. Sérgio foram possíveis graças à aprovação do projeto pela Lei Paulo Gustavo, incentivo que viabilizou a retomada do material preservado desde 2013, as gravações atuais e a conclusão do filme.</p>
                      <p className="text-box">O projeto conta também com o apoio da Prefeitura Municipal da Lapa e da Secretaria de Cultura, que contribuíram para que esta história pudesse chegar ao público em um momento tão simbólico para a cidade.</p>
                      <p className="text-box">Esse apoio reforça a importância de preservar e compartilhar a memória lapeana, valorizando personagens, lugares e acontecimentos que ajudam a contar quem somos.</p>
                  </div>
                  
                  <div className="apoio-banner" style={{marginTop: '4rem'}}>
                      <img src="/prefeitura e paulo gustavo.png" alt="Apoio Lei Paulo Gustavo e Prefeitura" />
                  </div>
              </div>
          </section>

          {/* QUOTE 4 */}
          <section className="quote-banner">
              <div className="container">
                  <h2 className="quote-text" style={{fontSize: '1.8rem'}}>"Preservar a memória também é cuidar do futuro da cidade."</h2>
              </div>
          </section>
          
          {/* POR QUE ASSISTIR */}
          <section className="content-section">
              <div className="container grid-2" style={{alignItems: 'center'}}>
                  <div>
                      <h2 className="section-title" style={{justifyContent: 'flex-start', fontSize: '2rem'}}>Por que assistir</h2>
                      <p className="text-box">Porque a história de uma cidade não vive apenas nos documentos. Ela vive nas falas, nas ruas, nos casarões, nos gestos e nas pessoas que ajudaram a construí-la.</p>
                      <p className="text-box">Dr. Sérgio é um filme para quem conheceu Sérgio Leoni, para quem ouviu falar dele e para quem ainda não sabe a dimensão de sua importância para a Lapa.</p>
                      <p className="text-box">É uma oportunidade de ouvir sua própria voz, revisitar sua trajetória e compreender como suas escolhas continuam presentes na cidade.</p>
                  </div>
                  <div style={{background: 'rgba(228, 213, 193, 0.4)', padding: '3rem', border: '1px solid var(--gold)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)'}}>
                      <p className="text-box" style={{fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontStyle: 'italic', color: 'var(--gold-dark)', marginBottom: '0', lineHeight: 1.5}}>"Para alguns, será lembrança. Para outros, descoberta. Para a Lapa, memória viva."</p>
                  </div>
              </div>
          </section>

          {/* ASSISTA RELEMBRE */}
          <section className="content-section" style={{background: 'var(--bg-charcoal)', color: 'var(--marfim)', textAlign: 'center', borderTop: '4px solid var(--gold)'}}>
              <div className="container">
                  <h2 className="section-title" style={{color: 'var(--gold-light)'}}>Assista, relembre e descubra</h2>
                  <p className="text-box" style={{color: '#EEE', fontSize: '1.2rem', marginBottom: '3rem'}}>Um documentário sobre um homem, uma cidade e uma memória que continua viva.</p>
                  
                  <h3 style={{fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--gold)', marginBottom: '0.5rem'}}>Dr. Sérgio</h3>
                  <p style={{textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '2rem'}}>Lançamento oficial</p>
                  
                  <p style={{marginBottom: '0.5rem'}}><strong>12 de junho, às 19 horas</strong></p>
                  <p style={{marginBottom: '0.5rem'}}>Auditório da Secretaria Municipal de Educação</p>
                  <p style={{marginBottom: '3rem'}}>Rua Barão do Rio Branco, nº 1861, Centro<br/>Lapa, Paraná</p>
                  
                  <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
                      <a href="https://share.google/uy6ARIU39IVfFdrKw" target="_blank" rel="noopener noreferrer" className="btn btn-dark" style={{borderColor: 'var(--gold)'}}>Como chegar 📍</a>
                  </div>
              </div>
          </section>

      </main>

      <footer id="contato">
          <div className="container">
              <div className="grid-2" style={{borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '3rem', marginBottom: '3rem'}}>
                  <div>
                      <h3 style={{ display: 'none' }}>Dr. Sérgio</h3>
                      <img src="/logo_dr_sergio.png" alt="Dr. Sérgio" className="footer-logo" />
                      <p style={{textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '0.75rem', marginBottom: '2rem', color: 'var(--gold)'}}>Documentário</p>
                      <p style={{fontSize: '0.85rem', lineHeight: 1.8, color: '#CCC', marginBottom: '2rem'}}>
                          <strong>Direção e roteiro:</strong> Nádia Burda<br/>
                          <strong>Direção de fotografia e edição:</strong> Douglas Coelho<br/>
                          <strong>Direção de fotografia, edição, direção de arte e marketing:</strong> Alyson Silva<br/>
                          <strong>Atriz mirim:</strong> Estela
                      </p>
                  </div>
                  <div className="grid-2">
                      <div>
                          <h4 style={{color: 'var(--gold-light)', marginBottom: '1rem', fontFamily: 'var(--font-serif)', fontSize: '1.2rem'}}>Links Úteis</h4>
                          <ul style={{listStyle: 'none', lineHeight: 2.2, fontSize: '0.9rem'}}>
                              <li><a href="#sobre" style={{color: '#FFF', textDecoration: 'none'}}>Sobre</a></li>
                              <li><a href="#projeto" style={{color: '#FFF', textDecoration: 'none'}}>O Projeto</a></li>
                              <li><a href="#equipe" style={{color: '#FFF', textDecoration: 'none'}}>Equipe</a></li>
                              <li><a href="#lancamento" style={{color: '#FFF', textDecoration: 'none'}}>Lançamento</a></li>
                              <li><a href="#apoio" style={{color: '#FFF', textDecoration: 'none'}}>Apoio</a></li>
                              <li><a href="#contato" style={{color: '#FFF', textDecoration: 'none'}}>Contato</a></li>
                          </ul>
                      </div>
                      <div>
                          <h4 style={{color: 'var(--gold-light)', marginBottom: '1rem', fontFamily: 'var(--font-serif)', fontSize: '1.2rem'}}>Apoio</h4>
                          <p style={{fontSize: '0.8rem', lineHeight: 1.8, color: '#BBB'}}>
                              Lei Paulo Gustavo<br/>
                              Ministério da Cultura<br/>
                              Governo Federal<br/>
                              Prefeitura Municipal da Lapa<br/>
                              Secretaria de Cultura
                          </p>
                      </div>
                  </div>
              </div>
              <div style={{textAlign: 'center', fontSize: '0.8rem', color: '#888'}}>
                  &copy; 2026 Documentário Dr. Sérgio. Todos os direitos reservados.
              </div>
          </div>
      </footer>
    </>
  )
}

export default App
