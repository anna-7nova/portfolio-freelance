import React from "react";
import { Link } from "../../../../components/Link";
import { Button } from "../../../../components/Button";
import { S } from "../Works_Styles";

type ProjectPropsType = {
  srcImage: string;
  title: string;
  text: string;
  demo: string;
  code: string;
};

export const Project: React.FC<ProjectPropsType> = (
  props: ProjectPropsType
) => {
  return (
    <S.StyledComponent>
      <S.ImageWrapper>
        <S.Image src={props.srcImage} />
        <Button>
          <Link href={props.demo} target="_blank">
            открыть проект
          </Link>
        </Button>
      </S.ImageWrapper>
      <S.Description>
        <h3>{props.title}</h3>
        <p>{props.text}</p>
        <Link active href={props.demo} target="_blank">
          demo
        </Link>
        <Link href={props.code} target="_blank">
          Code
        </Link>
      </S.Description>
    </S.StyledComponent>
  );
};
