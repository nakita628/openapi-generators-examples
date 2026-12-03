import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActorTokenSchema } from '../components'

const t = initTRPC.create()

export const actorTokensRouter = t.router({
  postActorTokens: t.procedure
    .input(
      v.strictObject({
        user_id: v.pipe(v.string(), v.description('The ID of the user being impersonated.')),
        actor: v.pipe(
          v.looseObject({
            sub: v.pipe(v.string(), v.description('The ID of the actor.')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
                ),
              ),
            ),
          }),
          v.description(
            'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
          ),
          v.metadata({ examples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }] }),
        ),
        expires_in_seconds: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 3600),
          v.description(
            'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
          ),
        ),
        session_max_duration_in_seconds: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1800),
          v.description(
            'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
          ),
        ),
      }),
    )
    .output(ActorTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActorTokensActorTokenIdRevoke: t.procedure
    .input(v.object({ actor_token_id: v.string() }))
    .output(ActorTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
