import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateGroupResultSchema, NullableBooleanSchema, TagSchema } from '../components'

export const postCreateGroup = os
  .route({
    method: 'POST',
    path: '/CreateGroup',
    description: 'Creates a group resource with a name and a filter expression. ',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
        ),
      'FilterExpression?': type('string').describe(
        'The filter expression defining criteria by which to group traces.',
      ),
      'InsightsConfiguration?': type({
        'InsightsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          ),
        ),
        'NotificationsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          ),
        ),
      }).describe('The structure containing configurations related to insights.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
    }),
  )
  .output(CreateGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
