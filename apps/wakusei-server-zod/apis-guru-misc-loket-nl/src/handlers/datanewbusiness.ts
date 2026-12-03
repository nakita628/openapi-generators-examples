import { os } from '@orpc/server'

export const getDatanewbusinessFunctions = os
  .route({
    method: 'GET',
    path: '/datanewbusiness/functions',
    tags: ['Data New Business'],
    summary: 'Get a list of functions',
    description:
      '__Activity name :__  GetDataNewBusinessFunctions <br/> Get a list of functions known by Data New Business. <br/>\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatanewbusinessToken = os
  .route({
    method: 'GET',
    path: '/datanewbusiness/token',
    tags: ['Data New Business'],
    summary: 'Get Data New Business token',
    description:
      '__Activity name :__ GetDataNewBusinessToken\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
