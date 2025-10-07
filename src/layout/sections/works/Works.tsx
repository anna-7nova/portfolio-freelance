import React, { useState } from "react";
import { StyledSectionTitle } from "../../../components/StyledSectionTitle";
import { TabMenu, TabStatusType } from "./tabMenu/TabMenu";
import { FlexWrapper } from "../../../components/FlexWrapper";
import { Project } from "./projects/Project";
import projectOne from "../../../assets/images/Project_1.png";
import projectTwo from "../../../assets/images/Project_2.png";
import projectTaskManager from "../../../assets/images/task-manager.png";
import projectLandingFlowers from "../../../assets/images/landing-avflowers.png";
import projectMiniTasks from "../../../assets/images/mini-tasks.png";
import projectTennisTour from "../../../assets/images/tennis-tour.png";
import projectTennisShop from "../../../assets/images/shop.png";
import { Container } from "../../../components/Container";
import { S } from "./Works_Styles";

const tubItems: Array<{ status: TabStatusType; title: string }> = [
  {
    title: "All",
    status: "all",
  },
  {
    title: "landing page",
    status: "landing",
  },
  {
    title: "React",
    status: "react",
  },
  {
    title: "spa",
    status: "spa",
  },
];

const projectsData = [
  {
    srcImage: projectTaskManager,
    title: "Task Manager",
    text: "Приложение для создания стикеров в виде списка задач. Можно использовать для трекинга новых и выполненных задач. Нужно пройти аутентификацию.",
    demo: "https://anna-7nova.github.io/my_to_do_list_with_vite/",
    code: "https://github.com/anna-7nova/my_to_do_list_with_vite",
    type: "spa",
  },
  {
    srcImage: projectLandingFlowers,
    title: "landing site",
    text: "Одностраничный сайт для студии флористики. Интерьерный декор из натуральных стабилизированных цветов.",
    demo: "https://avflowers.by",
    code: "https://github.com/Alesia0401/AV_flowers",
    type: "landing",
  },
  {
    srcImage: projectMiniTasks,
    title: "CodeFlow",
    text: "Задания в виде реакт-приложения для отработки самых часто встречающихся задач у разработчиков.",
    demo: "https://anna-7nova.github.io/tasks/",
    code: "https://github.com/anna-7nova/tasks",
    type: "react",
  },
  {
    srcImage: projectTennisShop,
    title: "Tennis shop",
    text: "Шоу-рум для тех кто живёт теннисом.",
    demo: "https://ikron.by/",
    code: "",
    type: "landing",
  },
  {
    srcImage: projectTennisTour,
    title: "Tennis tour",
    text: "Создавайте и управляйте теннисным турниром с помощью нашей удобной таблицы турнира. Она легко интегрируется с Google таблицами для удобного управления данными.",
    demo: "https://skideltour.tilda.ws/raiting",
    code: "https://docs.google.com/spreadsheets/d/1A-YXfQQtNdDNSU4SsOYQfxypaTVjf4J1J4qbYLnB01w/edit?gid=1770660651#gid=1770660651",
    type: "landing",
  },
];

export const Works: React.FC = () => {
  const [currentFilterStatus, setCurrentFilterStatus] = useState("all");

  let filteredWorks = projectsData;

  if (currentFilterStatus === "landing") {
    filteredWorks = projectsData.filter((item) => item.type === "landing");
  }
  if (currentFilterStatus === "react") {
    filteredWorks = projectsData.filter((item) => item.type === "react");
  }
  if (currentFilterStatus === "spa") {
    filteredWorks = projectsData.filter((item) => item.type === "spa");
  }

  function changeFilterStatus(value: TabStatusType) {
    setCurrentFilterStatus(value);
  }

  return (
    <S.Works>
      <Container id="works">
        <StyledSectionTitle>Мои проекты</StyledSectionTitle>
        <TabMenu
          tabItems={tubItems}
          changeFilterStatus={changeFilterStatus}
          currentFilterStatus={currentFilterStatus}
        />
        <FlexWrapper justify="space-between" align="flex-start" wrap="wrap">
          {filteredWorks.map(
            (
              p: {
                srcImage: string;
                title: string;
                text: string;
                demo: string;
                code: string;
              },
              index: number
            ) => {
              return (
                <Project
                  key={index}
                  srcImage={p.srcImage}
                  title={p.title}
                  text={p.text}
                  demo={p.demo}
                  code={p.code}
                />
              );
            }
          )}
        </FlexWrapper>
      </Container>
    </S.Works>
  );
};
