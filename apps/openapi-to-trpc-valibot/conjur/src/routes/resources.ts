import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountNameSchema,
  CountSchema,
  KindSchema,
  LimitSchema,
  OffsetSchema,
  ResourceIDSchema,
  RoleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(
      v.partial(
        v.object({
          account: AccountNameSchema,
          kind: KindSchema,
          search: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Only returns results that contain this string value'),
            v.metadata({ examples: ['password'] }),
          ),
          offset: OffsetSchema,
          limit: LimitSchema,
          count: CountSchema,
          role: RoleTypeSchema,
          acting_as: RoleTypeSchema,
        }),
      ),
    )
    .output(
      v.union([
        v.pipe(
          v.array(
            Paths1resources1Account1Kind1IdentifierGetResponses200ContentApplication1jsonSchema,
          ),
          v.metadata({
            examples: [
              [
                {
                  annotations: [],
                  created_at: '2021-03-23T16:37:14.455+00:00',
                  id: 'dev:policy:conjur/authn-ldap/test',
                  owner: 'dev:user:admin',
                  permissions: [],
                  policy: 'dev:policy:root',
                  policy_versions: [],
                },
              ],
            ],
          }),
        ),
        v.pipe(v.object({}), v.metadata({ examples: [{ count: 10 }] })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccount: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: v.optional(KindSchema),
        search: v.optional(Paths1resourcesGetParameters2Schema),
        offset: v.optional(OffsetSchema),
        limit: v.optional(LimitSchema),
        count: v.optional(CountSchema),
        role: v.optional(RoleTypeSchema),
        acting_as: v.optional(RoleTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKind: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        search: v.optional(Paths1resourcesGetParameters2Schema),
        offset: v.optional(OffsetSchema),
        limit: v.optional(LimitSchema),
        count: v.optional(CountSchema),
        role: v.optional(RoleTypeSchema),
        acting_as: v.optional(RoleTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKindIdentifier: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        permitted_roles: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        privilege: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Denotes a type of permission allowed on a resource'),
            v.metadata({ examples: ['execute'] }),
          ),
        ),
        check: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Checks whether a role has a privilege on a resource.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        role: v.optional(RoleTypeSchema),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            created_at: v.string(),
            id: v.string(),
            owner: v.string(),
            permissions: v.array(
              v.partial(v.object({ privilege: v.string(), role: v.string(), policy: v.string() })),
            ),
            policy: v.string(),
            annotations: v.array(
              v.pipe(
                v.partial(v.object({ name: v.string(), value: v.string(), policy: v.string() })),
                v.metadata({
                  examples: [
                    {
                      name: 'purpose',
                      value: 'demonstrate storing & fetching secrets using Conjur',
                      policy: 'myConjurAccount:policy:root',
                    },
                  ],
                }),
              ),
            ),
            secrets: v.array(v.partial(v.object({ version: v.number(), expires_at: v.string() }))),
            restricted_to: v.array(v.string()),
            policy_versions: v.array(
              v.pipe(
                v.partial(
                  v.object({
                    version: v.number(),
                    created_at: v.string(),
                    policy_text: v.string(),
                    policy_sha256: v.string(),
                    finished_at: v.string(),
                    client_ip: v.nullable(v.string()),
                    id: v.string(),
                    role: v.string(),
                  }),
                ),
                v.metadata({
                  examples: [
                    {
                      client_ip: '172.19.0.6',
                      created_at: '2021-03-23T16:37:09.250+00:00',
                      finished_at: '2021-03-23T16:37:09.435+00:00',
                      id: 'dev:policy:root',
                      policy_sha256:
                        '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                      policy_text: '- !variable one/password\n- !variable testSecret\n',
                      role: 'dev:user:admin',
                      version: 15,
                    },
                  ],
                }),
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              annotations: [],
              created_at: '2021-03-23T16:37:14.455+00:00',
              id: 'dev:policy:conjur/authn-ldap/test',
              owner: 'dev:user:admin',
              permissions: [],
              policy: 'dev:policy:root',
              policy_versions: [],
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
