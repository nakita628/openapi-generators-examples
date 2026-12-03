import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getGetemailinfo: oc
    .route({
      method: 'GET',
      path: '/getemailinfo',
      tags: ['Email Address Information'],
      summary: 'Gets email validation information for an email address',
      description: 'Get email validation information and other demographics for an email address.',
      successDescription: 'Email validation and demographic information',
    })
    .input(v.object({ license: v.string(), email: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Credits: v.string(),
          Email: v.string(),
          Geolocation: v.string(),
          Info: v.string(),
          IsDisposable: v.string(),
          IsEducational: v.string(),
          IsGeneric: v.string(),
          IsGovernment: v.string(),
          IsOrganizational: v.string(),
          IsVulgar: v.string(),
          Response: v.string(),
        }),
      ),
    ),
}
