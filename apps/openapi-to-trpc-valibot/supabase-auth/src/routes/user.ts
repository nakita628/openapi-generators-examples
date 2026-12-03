import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchemaSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.email()),
          phone: v.string(),
          password: v.string(),
          nonce: v.string(),
          data: v.object({}),
          app_metadata: v.object({}),
          channel: v.picklist(['sms', 'whatsapp']),
        }),
      ),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdentitiesAuthorize: t.procedure
    .input(
      v.object({
        provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
        scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
        code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdentitiesIdentityId: t.procedure
    .input(
      v.object({
        identityId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserOauthGrants: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            client: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique client identifier'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Human-readable name of the client application'),
                  ),
                  uri: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description("URL of the client application's homepage"),
                  ),
                  logo_uri: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description("URL of the client application's logo"),
                  ),
                }),
              ),
              v.description('OAuth client details'),
            ),
            scopes: v.pipe(
              v.array(v.string()),
              v.description('List of scopes granted to this client'),
            ),
            granted_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp when grant was authorized'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserOauthGrants: t.procedure
    .input(
      v.object({
        client_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
