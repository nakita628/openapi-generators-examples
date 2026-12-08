import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        account: AccountNameSchema.exactOptional(),
        kind: KindSchema.exactOptional(),
        search: z
          .string()
          .min(1)
          .meta({
            description: 'Only returns results that contain this string value',
            examples: ['password'],
          })
          .exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z
          .array(
            Paths1resources1Account1Kind1IdentifierGetResponses200ContentApplication1jsonSchema,
          )
          .meta({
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
        z.object({}).meta({ examples: [{ count: 10 }] }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccount: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema.exactOptional(),
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKind: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: OffsetSchema.exactOptional(),
        limit: LimitSchema.exactOptional(),
        count: CountSchema.exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKindIdentifier: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        permitted_roles: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        privilege: z
          .string()
          .min(1)
          .meta({
            description: 'Denotes a type of permission allowed on a resource',
            examples: ['execute'],
          })
          .exactOptional(),
        check: z
          .boolean()
          .meta({
            description: 'Checks whether a role has a privilege on a resource.',
            examples: [true],
          })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
      }),
    )
    .output(
      z
        .object({
          created_at: z.string().exactOptional(),
          id: z.string().exactOptional(),
          owner: z.string().exactOptional(),
          permissions: z
            .array(
              z.object({
                privilege: z.string().exactOptional(),
                role: z.string().exactOptional(),
                policy: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          policy: z.string().exactOptional(),
          annotations: z
            .array(
              z
                .object({
                  name: z.string().exactOptional(),
                  value: z.string().exactOptional(),
                  policy: z.string().exactOptional(),
                })
                .meta({
                  examples: [
                    {
                      name: 'purpose',
                      value: 'demonstrate storing & fetching secrets using Conjur',
                      policy: 'myConjurAccount:policy:root',
                    },
                  ],
                }),
            )
            .exactOptional(),
          secrets: z
            .array(
              z.object({
                version: z.number().exactOptional(),
                expires_at: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          restricted_to: z.array(z.string()).exactOptional(),
          policy_versions: z
            .array(
              z
                .object({
                  version: z.number().exactOptional(),
                  created_at: z.string().exactOptional(),
                  policy_text: z.string().exactOptional(),
                  policy_sha256: z.string().exactOptional(),
                  finished_at: z.string().exactOptional(),
                  client_ip: z.string().nullable().exactOptional(),
                  id: z.string().exactOptional(),
                  role: z.string().exactOptional(),
                })
                .meta({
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
            )
            .exactOptional(),
        })
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
