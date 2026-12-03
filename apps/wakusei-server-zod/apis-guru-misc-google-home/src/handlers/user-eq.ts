import { os } from '@orpc/server'
import { SetEqualizerValuesRequestSchema } from '../components'

export const postUserEqSetEqualizer = os
  .route({
    method: 'POST',
    path: '/user_eq/set_equalizer',
    tags: ['Assistant'],
    summary: 'Set Equalizer Values',
    description:
      'This can only set new equalizer values. To get already set values, use /setup/eureka_info.\n\nThe body is mandatory. It can either contain `low_shelf` or `high_shelf` or both.\n\n`low_shelf.gain_db` and `high_shelf.gain_db` refer to **bass** and **treble** respectively.\n\nDefault values are 0 for both.  \nWhile the slider in the Home app only ranges from -6 to +6, they can be set to any integer like 50 or -100. These changes persist.',
  })
  .input(SetEqualizerValuesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
