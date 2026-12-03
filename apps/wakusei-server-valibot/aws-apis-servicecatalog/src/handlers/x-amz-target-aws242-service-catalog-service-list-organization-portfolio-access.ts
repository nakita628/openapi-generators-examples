import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListOrganizationPortfolioAccessOutputSchema,
  OrganizationNodeTypeSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListOrganizationPortfolioAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess',
    description:
      '<p>Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin.</p> <p>If a delegated admin is de-registered, they can no longer perform this operation.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      AcceptLanguage: v.optional(
        v.intersect([
          AcceptLanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      PortfolioId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.'),
        ),
      ]),
      OrganizationNodeType: v.intersect([
        OrganizationNodeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  )
  .output(ListOrganizationPortfolioAccessOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
