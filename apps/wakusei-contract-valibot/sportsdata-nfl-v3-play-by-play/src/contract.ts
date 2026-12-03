import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { PlayByPlaySchema } from './components'

export const contract = {
  getFormatPlayByPlaySeasonWeekHometeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayByPlay/{season}/{week}/{hometeam}',
      summary: 'Play By Play',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        hometeam: v.string(),
      }),
    )
    .output(PlayByPlaySchema),
  getFormatPlayByPlayDeltaSeasonWeekMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayByPlayDelta/{season}/{week}/{minutes}',
      summary: 'Play By Play Delta',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        week: v.string(),
        minutes: v.string(),
      }),
    )
    .output(v.array(PlayByPlaySchema)),
  getFormatSimulatedPlayByPlayNumberofplays: oc
    .route({
      method: 'GET',
      path: '/{format}/SimulatedPlayByPlay/{numberofplays}',
      summary: 'Play By Play Simulation',
      description:
        'Gets simulated live play-by-play of NFL games, covering the Conference Championship games on January 21, 2018.',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        numberofplays: v.string(),
      }),
    )
    .output(v.array(PlayByPlaySchema)),
}
