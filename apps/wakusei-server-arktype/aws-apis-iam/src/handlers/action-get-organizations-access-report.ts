import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetOrganizationsAccessReport = os
  .route({
    method: 'GET',
    path: '/#Action=GetOrganizationsAccessReport',
    description:
      '<p>Retrieves the service last accessed data report for Organizations that was previously generated using the <code> <a>GenerateOrganizationsAccessReport</a> </code> operation. This operation retrieves the status of your report job and the report contents.</p> <p>Depending on the parameters that you passed when you generated the report, the data returned could include different information. For details, see <a>GenerateOrganizationsAccessReport</a>.</p> <p>To call this operation, you must be signed in to the management account in your organization. SCPs must be enabled for your organization root. You must have permissions to perform this operation. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_access-advisor.html">Refining permissions using service last accessed data</a> in the <i>IAM User Guide</i>.</p> <p>For each service that principals in an account (root user, IAM users, or IAM roles) could access using SCPs, the operation returns details about the most recent access attempt. If there was no attempt, the service is listed without details about the most recent attempt to access the service. If the operation fails, it returns the reason that it failed.</p> <p>By default, the list is sorted by service namespace.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      JobId: type('string').narrow(
        (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
      ),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'Marker?': type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
      'SortKey?': type(
        "'SERVICE_NAMESPACE_ASCENDING' | 'SERVICE_NAMESPACE_DESCENDING' | 'LAST_AUTHENTICATED_TIME_ASCENDING' | 'LAST_AUTHENTICATED_TIME_DESCENDING'",
      ),
      Action: type("'GetOrganizationsAccessReport'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'GetOrganizationsAccessReport'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
