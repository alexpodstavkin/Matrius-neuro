import { Countdown } from '@/components/Countdown'
import { RegisterForm } from '@/components/RegisterForm'

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ''

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10" aria-hidden>
      <path d="M12 6.5C10.2 5.2 7.6 4.5 4 4.5v13c3.6 0 6.2.7 8 2 1.8-1.3 4.4-2 8-2v-13c-3.6 0-6.2.7-8 2Z" />
      <path d="M12 6.5v13" />
      <path d="m15.5 2.5.6 1.3 1.4.2-1 1 .2 1.4-1.2-.7-1.3.7.3-1.4-1-1 1.4-.2.6-1.3Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Page() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-column bg-column px-4 pb-10 pt-5 md:px-10">
      {/* Логотип */}
      <div className="flex h-[60px] items-center justify-center gap-3">
        <img src={`${BASE}/matrius-logo.png`} alt="" className="h-11 w-11 rounded-full" />
        <span className="text-[24px] font-semibold tracking-[-0.3px] text-navy">Матриус</span>
      </div>

      {/* Фото + таймер + пилюля */}
      <div className="relative mt-[10px]">
        <img
          src={`${BASE}/hero-diagnostika.jpg`}
          alt="Дети за ноутбуком на онлайн-занятии"
          className="aspect-[4/3] w-full sm:aspect-[760/430] rounded-[20px] object-cover"
        />
        {/* Мобильная: карточка наезжает на фото, пилюля под ней. От sm — как на референсе:
            карточка слева на нижнем крае фото, пилюля справа сразу под фото. */}
        <div className="relative z-10 -mt-[56px] flex flex-col gap-3 sm:absolute sm:inset-x-0 sm:top-full sm:mt-0 sm:block">
          <div className="mx-3 rounded-[20px] bg-white px-4 pb-4 pt-5 text-center sm:absolute sm:flex sm:h-[150px] sm:flex-col sm:justify-center sm:py-0 sm:left-5 sm:top-[-76px] sm:mx-0 sm:w-[280px]">
            <div className="mb-3 text-[22px] font-bold leading-none tracking-[-0.5px] text-[#0e0e0e] max-[300px]:text-[19px] md:text-[23px]">
              Запись открыта ещё:
            </div>
            <Countdown />
          </div>
          <div className="flex h-[52px] items-center justify-center rounded-full bg-orange px-6 text-center text-[15px] font-bold max-[300px]:px-3 max-[300px]:text-[14px] text-white sm:absolute sm:right-0 sm:top-2 sm:h-[60px] sm:w-[min(320px,calc(100%_-_312px))] sm:text-[16px]">
            Количество мест ограничено
          </div>
        </div>
      </div>

      {/* H1 */}
      <h1 className="mt-10 sm:mt-[128px] text-[min(30px,calc((100vw_-_32px)/11.4))] font-bold leading-[1.02] tracking-[-0.8px] text-[#0d0d0d] sm:text-[38px] md:mt-[130px] md:text-[44px] md:leading-[46px] md:tracking-[-1px]">
        <span className="hl">Бесплатный урок-диагностика</span> для&nbsp;детей от 5 до 18&nbsp;лет. Узнайте сильные стороны ребёнка и точки его&nbsp;роста.
      </h1>

      {/* Navy-карточка */}
      <div className="lesson-callout mt-7 flex items-start gap-3 rounded-[20px] bg-navy px-5 py-5 text-white md:mt-9 md:gap-5">
        <div className="shrink-0 pt-0.5"><BookIcon /></div>
        <p className="text-[16px] font-semibold leading-[23px] md:text-[18px] md:leading-[25px]">
          На индивидуальном онлайн-занятии педагог оценит уровень знаний и навыков ребёнка по выбранному направлению, определит его сильные стороны и зоны роста, а также даст персональные рекомендации по дальнейшему развитию.
        </p>
      </div>

      {/* Текст-письмо */}
      <div className="mt-7 space-y-[22px] text-[16px] leading-[22px] text-black">
        <p>Ребёнок долго делает домашние задания, быстро отвлекается, испытывает трудности с чтением, математикой или речью? А может, вы просто хотите развить его способности и помочь раскрыть потенциал?</p>
        <p>В онлайн-школе «Матриус» мы не просто даём знания, а учим детей учиться: самостоятельно мыслить, концентрироваться, понимать и запоминать информацию, справляться со сложными задачами и не бояться ошибок.</p>
        <p>Направления бесплатного занятия:</p>
        <ul className="list-disc space-y-3 pl-6">
          <li>Скорочтение и Логопедия — развиваем навыки чтения, понимания текста и грамотной речи.</li>
          <li>Математика и Ментальная арифметика — развиваем логическое мышление, память и навыки счёта.</li>
          <li>Подготовка к школе и ОГЭ — помогаем уверенно начать обучение и подготовиться к экзаменам.</li>
          <li>Русский и Английский языки — повышаем грамотность, расширяем словарный запас и развиваем языковые навыки.</li>
        </ul>
        <p>Если вы не знаете, какое направление выбрать, мы поможем определиться.</p>
        <p>В конце занятия педагог поделится результатами диагностики, даст рекомендации и предложит подходящую программу обучения.</p>
        <p className="italic">Оставьте заявку ниже — мы свяжемся с вами, поможем выбрать направление и подберём удобное время занятия.</p>
      </div>

      {/* Форма */}
      <section id="form" className="mt-8">
        <RegisterForm />
      </section>

      {/* Узкий подвал */}
      <footer className="mt-12 border-t border-ink/10 pt-6 text-center text-[12px] leading-[18px] text-muted">
        <p>
          ООО «МАТРИУС ГРУПП» · ИНН 1840120295 · ОГРН 1231800007670
          <br />
          Образовательная лицензия № Л035-01265-18/00652138 от 19.05.2023
        </p>
        <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="https://matrius.online/privacypolicy" target="_blank" rel="noopener" className="underline hover:text-navy">Политика конфиденциальности</a>
          <a href="https://matrius.online/personaldata" target="_blank" rel="noopener" className="underline hover:text-navy">Согласие на обработку ПД</a>
          <a href="https://matrius.online/publicofertamatrius" target="_blank" rel="noopener" className="underline hover:text-navy">Договор оферты</a>
        </p>
      </footer>
    </main>
  )
}
