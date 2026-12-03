import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCalendarsAllDvdStartDateDays = os.getCalendarsAllDvdStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsAllMoviesStartDateDays = os.getCalendarsAllMoviesStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsAllShowsNewStartDateDays = os.getCalendarsAllShowsNewStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsAllShowsPremieresStartDateDays =
  os.getCalendarsAllShowsPremieresStartDateDays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCalendarsAllShowsStartDateDays = os.getCalendarsAllShowsStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsMyDvdStartDateDays = os.getCalendarsMyDvdStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsMyMoviesStartDateDays = os.getCalendarsMyMoviesStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsMyShowsNewStartDateDays = os.getCalendarsMyShowsNewStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCalendarsMyShowsPremieresStartDateDays =
  os.getCalendarsMyShowsPremieresStartDateDays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCalendarsMyShowsStartDateDays = os.getCalendarsMyShowsStartDateDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
