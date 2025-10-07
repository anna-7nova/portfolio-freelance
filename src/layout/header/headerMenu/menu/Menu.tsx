import React from 'react';
import {S} from '../HeaderMenu_Styles'

export const Menu: React.FC<{ menuItems: Array<string> }> = (props: { menuItems: Array<string> }) => {
    const hrefItems = ["#", "#skills", "#works", "#contacts"]
    return (
        <ul>
            {props.menuItems.map((item: string, index: number) => {
                return (
                    <S.ListItem key={index}>
                        <S.Link href={hrefItems[index]}>
                            {item}
                            <S.Mask><span>{item}</span></S.Mask>
                            <S.Mask><span>{item}</span></S.Mask>
                        </S.Link>
                    </S.ListItem>
                )
            })}
        </ul>
    );
}

