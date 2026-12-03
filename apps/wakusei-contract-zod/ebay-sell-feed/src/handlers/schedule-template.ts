import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScheduleTemplate = os.getScheduleTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScheduleTemplateScheduleTemplateId =
  os.getScheduleTemplateScheduleTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
