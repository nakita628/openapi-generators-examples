import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetOrganizationsAccessReport = os
  .route({
    method: 'GET',
    path: '/#Action=GetOrganizationsAccessReport',
    description:
      '<p>Retrieves the service last accessed data report for Organizations that was previously generated using the <code> <a>GenerateOrganizationsAccessReport</a> </code> operation. This operation retrieves the status of your report job and the report contents.</p> <p>Depending on the parameters that you passed when you generated the report, the data returned could include different information. For details, see <a>GenerateOrganizationsAccessReport</a>.</p> <p>To call this operation, you must be signed in to the management account in your organization. SCPs must be enabled for your organization root. You must have permissions to perform this operation. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html">Refining permissions using service last accessed data</a> in the <i>IAM User Guide</i>.</p> <p>For each service that principals in an account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, it returns the reason that it failed.</p> <p>By default, the list is sorted by service namespace.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      JobId: z.string().length(36),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      Marker: z
        .string()
        .regex(/[\u0020-\u00FF]+/)
        .min(1)
        .max(320)
        .exactOptional(),
      SortKey: z
        .enum([
          'SERVICE_NAMESPACE_ASCENDING',
          'SERVICE_NAMESPACE_DESCENDING',
          'LAST_AUTHENTICATED_TIME_ASCENDING',
          'LAST_AUTHENTICATED_TIME_DESCENDING',
        ])
        .exactOptional(),
      Action: z.literal('GetOrganizationsAccessReport'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetOrganizationsAccessReport = os
  .route({
    method: 'POST',
    path: '/#Action=GetOrganizationsAccessReport',
    description:
      '<p>Retrieves the service last accessed data report for Organizations that was previously generated using the <code> <a>GenerateOrganizationsAccessReport</a> </code> operation. This operation retrieves the status of your report job and the report contents.</p> <p>Depending on the parameters that you passed when you generated the report, the data returned could include different information. For details, see <a>GenerateOrganizationsAccessReport</a>.</p> <p>To call this operation, you must be signed in to the management account in your organization. SCPs must be enabled for your organization root. You must have permissions to perform this operation. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html">Refining permissions using service last accessed data</a> in the <i>IAM User Guide</i>.</p> <p>For each service that principals in an account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, it returns the reason that it failed.</p> <p>By default, the list is sorted by service namespace.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetOrganizationsAccessReport'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
