import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLink = os
  .route({
    method: 'POST',
    path: '/link',
    tags: ['Users'],
    summary: 'Link web activity to user',
    description:
      '💡 You don\'t need to use this endpoint if you use our JavaScript snippet in your application.\n\nThis endpoint is used to link web activity to a user in your application. This will help you discover which channels and campaigns work best.\n\nWhen our JavaScript snippet is embedded on your website, blog or landing pages, a cookie named "__journey" will be set.\n\nThis will only work if your website and application are under the same top level domain.\n\nWebsite, blog or landing pages\n* www.my-domain.tld\n* blog.my-domain.tld\n* landing-page.my-domain.tld\n\nApplication\n* app.my-domain.tld\n\nThe cookie on my-domain.tld will also be send to your app domain.\n\nYou should call this endpoint after the user succesfully logged in (so that you know the user\'s ID). Use the value of the cookie as device ID.',
    successStatus: 201,
    successDescription: 'Object was created',
  })
  .input(
    v.pipe(
      v.object({
        deviceId: v.string(),
        identification: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the user'),
                ),
                userId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the user in your database'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('User identification requires a userId, email or both'),
        ),
      }),
      v.description('Link web activity to user'),
    ),
  )
  .output(
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.pipe(
        v.object({ message: v.string() }),
        v.description('The message specifies what is done'),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
