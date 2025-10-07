import React from 'react';
import { FlexWrapper } from '../../../components/FlexWrapper';
import { StyledSectionTitle } from '../../../components/StyledSectionTitle';
import { Skill } from './skill/Skill';
import { Container } from '../../../components/Container';

const skillsData = [
    {
        IconSkillId: "code",
        titleValue: "html5",
        textValue: "Создаю адаптивные и кроссбраузерные интерфейсы."
    },
    {
        IconSkillId: "css",
        titleValue: "css3",
        textValue: "В работе использую методологии CSS Modules и BEM."
    },
    {
        IconSkillId: "typescript",
        titleValue: "typescript",
        textValue: "Использую типизацию, Utility Types, Generic type."
    },
    {
        IconSkillId: "react",
        titleValue: "React",
        textValue: "Cоздание и повторное использованием функциональных компонентов, применение хуков, и пониманием жизненного цикла и оптимизации."
    },
    {
        IconSkillId: "redux",
        titleValue: "Redux",
        textValue: "Для управления состоянием проекта использую Redux Toolkit, включая RTK Query."
    },
    
    {
        IconSkillId: "styledComponents",
        titleValue: "UI libraries",
        textValue: "Готовые решения из MUI, Chakra UI, StyledComponents адаптировала относительно дизайна макета в Figma. Соблюдаю PixelPerfect."
    },
    {
        IconSkillId: "vitest",
        titleValue: "Vitest",
        textValue: "Имею опыт написания unit-тестов (Vitest, Jest)."
    },
    {
        IconSkillId: "nextjs",
        titleValue: "Next.js",
        textValue: "Изучаю Next.js и работаю с новым pet-проектом. "
    },
    {
        IconSkillId: "figma",
        titleValue: "web design",
        textValue: "Могу доработать или адаптировать под запрос дизайн макета в Figma."
    },
]

export const Skills: React.FC = () => {
    return (
        <section>
            <Container id="skills">
                <StyledSectionTitle>Мои навыки</StyledSectionTitle>
                <FlexWrapper wrap='wrap' justify='space-between'>
                    {
                        skillsData.map((s:{IconSkillId:string, titleValue: string, textValue: string}, index: number) => {
                            return (
                                <Skill key={index} 
                                        IconSkillId={s.IconSkillId} 
                                        titleValue={s.titleValue} 
                                        textValue={s.textValue}/>
                            )
                        })
                    }
                </FlexWrapper>
            </Container>
        </section>
    );
};