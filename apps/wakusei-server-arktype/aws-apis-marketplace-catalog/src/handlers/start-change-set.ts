import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChangeSchema, StartChangeSetResponseSchema, TagSchema } from '../components'

export const postStartChangeSet = os
  .route({
    method: 'POST',
    path: '/StartChangeSet',
    description:
      '<p>Allows you to request changes for your entities. Within a single <code>ChangeSet</code>, you can\'t start the same change type against the same entity multiple times. Additionally, when a <code>ChangeSet</code> is running, all the entities targeted by the different changes are locked until the change set has completed (either succeeded, cancelled, or failed). If you try to start a change set containing a change against an entity that is already locked, you will receive a <code>ResourceInUseException</code> error.</p> <p>For example, you can\'t start the <code>ChangeSet</code> described in the <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/API_StartChangeSet.html#API_StartChangeSet_Examples">example</a> later in this topic because it contains two changes to run the same change type (<code>AddRevisions</code>) against the same entity (<code>entity-id@1</code>).</p> <p>For more information about working with change sets, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets"> Working with change sets</a>. For information on change types for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Als, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      ChangeSet: type(type(ChangeSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe('Array of <code>change</code> object.'),
      'ChangeSetName?': type('string')
        .and(/^[\w\s+=.:@-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A unique token to identify the request to ensure idempotency.'),
      'ChangeSetTags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
        ),
    }),
  )
  .output(StartChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
