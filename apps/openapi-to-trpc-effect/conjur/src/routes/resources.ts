import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(AccountNameSchema),
          kind: Schema.optionalKey(KindSchema),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Only returns results that contain this string value',
              jsonSchemaExamples: ['password'],
            }),
          ),
          offset: Schema.optionalKey(OffsetSchema),
          limit: Schema.optionalKey(LimitSchema),
          count: Schema.optionalKey(CountSchema),
          role: Schema.optionalKey(RoleTypeSchema),
          acting_as: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(
            Paths1resources1Account1Kind1IdentifierGetResponses200ContentApplication1jsonSchema,
          ).annotate({
            jsonSchemaExamples: [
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
          Schema.Struct({}).annotate({ jsonSchemaExamples: [{ count: 10 }] }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: Schema.optionalKey(KindSchema),
          search: Schema.optionalKey(Paths1resourcesGetParameters2Schema),
          offset: Schema.optionalKey(OffsetSchema),
          limit: Schema.optionalKey(LimitSchema),
          count: Schema.optionalKey(CountSchema),
          role: Schema.optionalKey(RoleTypeSchema),
          acting_as: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          search: Schema.optionalKey(Paths1resourcesGetParameters2Schema),
          offset: Schema.optionalKey(OffsetSchema),
          limit: Schema.optionalKey(LimitSchema),
          count: Schema.optionalKey(CountSchema),
          role: Schema.optionalKey(RoleTypeSchema),
          acting_as: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesAccountKindIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
          permitted_roles: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          privilege: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Denotes a type of permission allowed on a resource',
              jsonSchemaExamples: ['execute'],
            }),
          ),
          check: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Checks whether a role has a privilege on a resource.',
              jsonSchemaExamples: [true],
            }),
          ),
          role: Schema.optionalKey(RoleTypeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                privilege: Schema.optionalKey(Schema.String),
                role: Schema.optionalKey(Schema.String),
                policy: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          policy: Schema.optionalKey(Schema.String),
          annotations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                value: Schema.optionalKey(Schema.String),
                policy: Schema.optionalKey(Schema.String),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    name: 'purpose',
                    value: 'demonstrate storing & fetching secrets using Conjur',
                    policy: 'myConjurAccount:policy:root',
                  },
                ],
              }),
            ),
          ),
          secrets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                version: Schema.optionalKey(Schema.Number),
                expires_at: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          restricted_to: Schema.optionalKey(Schema.Array(Schema.String)),
          policy_versions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                version: Schema.optionalKey(Schema.Number),
                created_at: Schema.optionalKey(Schema.String),
                policy_text: Schema.optionalKey(Schema.String),
                policy_sha256: Schema.optionalKey(Schema.String),
                finished_at: Schema.optionalKey(Schema.String),
                client_ip: Schema.optionalKey(Schema.NullOr(Schema.String)),
                id: Schema.optionalKey(Schema.String),
                role: Schema.optionalKey(Schema.String),
              }).annotate({
                jsonSchemaExamples: [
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
        }).annotate({
          jsonSchemaExamples: [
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
