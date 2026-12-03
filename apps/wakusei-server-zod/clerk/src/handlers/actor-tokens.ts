import { os } from '@orpc/server'
import * as z from 'zod'
import { ActorTokenSchema } from '../components'

export const postActorTokens = os
  .route({
    method: 'POST',
    path: '/actor_tokens',
    tags: ['Actor Tokens'],
    summary: 'Create actor token',
    description:
      'Create an actor token that can be used to impersonate the given user.\nThe `actor` parameter needs to include at least a "sub" key whose value is the ID of the actor (impersonating) user.',
    successDescription: 'Success',
  })
  .input(
    z.strictObject({
      user_id: z.string().meta({ description: 'The ID of the user being impersonated.' }),
      actor: z
        .looseObject({
          sub: z.string().meta({ description: 'The ID of the actor.' }),
          type: z
            .string()
            .meta({
              description:
                'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
          examples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }],
        }),
      expires_in_seconds: z
        .int()
        .default(3600)
        .meta({
          description:
            'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
        })
        .exactOptional(),
      session_max_duration_in_seconds: z
        .int()
        .default(1800)
        .meta({
          description:
            'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
        })
        .exactOptional(),
    }),
  )
  .output(ActorTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActorTokensActorTokenIdRevoke = os
  .route({
    method: 'POST',
    path: '/actor_tokens/{actor_token_id}/revoke',
    tags: ['Actor Tokens'],
    summary: 'Revoke actor token',
    description: 'Revokes a pending actor token.',
    successDescription: 'Success',
  })
  .input(z.object({ actor_token_id: z.string() }))
  .output(ActorTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
