import { oc } from '@orpc/contract'
import * as z from 'zod'
import { CharityOrgSchema, CharitySearchResponseSchema } from './components'

export const contract = {
  getCharityOrg: oc
    .route({
      method: 'GET',
      path: '/charity_org',
      tags: ['charity_org'],
      description:
        'This call is used to search for supported charitable organizations. It allows users to search for a specific charitable organization, or for multiple charitable organizations, from a particular charitable domain and/or geographical region, or by using search criteria.<br /><br />The call returns paginated search results containing the charitable organizations that match the specified criteria.',
    })
    .input(
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        q: z.string().exactOptional(),
        registration_ids: z.string().exactOptional(),
      }),
    )
    .output(CharitySearchResponseSchema),
  getCharityOrgCharityOrgId: oc
    .route({
      method: 'GET',
      path: '/charity_org/{charity_org_id}',
      tags: ['charity_org'],
      description:
        'This call is used to retrieve detailed information about supported charitable organizations. It allows users to retrieve the details for a specific charitable organization using its charity organization ID.',
    })
    .input(z.object({ charity_org_id: z.string() }))
    .output(CharityOrgSchema),
}
