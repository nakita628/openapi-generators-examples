import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListChannelsModeratedByAppInstanceUserResponseSchema } from '../components'

export const getChannelsScopeAppInstanceUserModeratedChannels = os
  .route({
    method: 'GET',
    path: '/channels#scope=app-instance-user-moderated-channels',
    description:
      '<p>A list of the channels moderated by an <code>AppInstanceUser</code>.</p> <note> <p>The <code>x-amz-chime-bearer</code> request header is mandatory. Use the <code>AppInstanceUserArn</code> of the user that makes the API call as the value in the header.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      'app-instance-user-arn?': type('string')
        .and(
          /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
        )
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'next-token?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      scope: type("'app-instance-user-moderated-channels'"),
    }),
  )
  .output(ListChannelsModeratedByAppInstanceUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
