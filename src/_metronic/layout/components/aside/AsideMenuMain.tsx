
import React from 'react'
import {AsideMenuItemWithSub} from './AsideMenuItemWithSub'
import {AsideMenuItem} from './AsideMenuItem'

export function AsideMenuMain() {
  return (
    <>
      {/* Home */}
      <AsideMenuItem
        to='/home'
        title='Home'
        fontIcon='flaticon-speedometer fs-1'
      />

      {/* Budget */}
      <AsideMenuItemWithSub
        to='/budget'
        title='Budget'
        fontIcon='flaticon-money-management fs-1'
      >
        <AsideMenuItem to='/budget/run-detaillee' title='Run détaillée' hasBullet={true} />
        <AsideMenuItem to='/budget/build-detaillee' title='Build détaillée' hasBullet={true} />
        <AsideMenuItem to='/budget/enable' title='Enable' hasBullet={true} />
      </AsideMenuItemWithSub>

      {/* Accostage */}
      <AsideMenuItem
        to='/accostage'
        title='Accostage'
        fontIcon='flaticon-excel fs-1'
      />
    </>
  )
}
