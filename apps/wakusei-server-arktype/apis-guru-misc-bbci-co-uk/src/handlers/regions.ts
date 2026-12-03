import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['Regions'],
    summary: 'List all regions',
    description: 'Get the list of all the regions TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(type({ lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
