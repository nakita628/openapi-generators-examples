import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BulkCredentialRequestSchema,
  ErrorSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardRegistrationSchema,
  SimpleSIMCardSchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  postActionsBulkTelephonyCredentials: t.procedure
    .input(BulkCredentialRequestSchema)
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsBulkTelephonyCredentials: t.procedure
    .input(v.object({ 'filter[tag]': v.string() }))
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionsBulkTelephonyCredentials: t.procedure
    .input(
      v.object({
        'filter[tag]': v.string(),
        amount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('Identifies the connection this credential is associated with.'),
          v.metadata({ examples: ['1234567890'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A default name for all credentials.'),
            v.metadata({ examples: ['Default Credentials'] }),
          ),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
          ),
          v.metadata({ examples: ['My Credentials'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsNetworkPreferencesSimCards: t.procedure
    .input(
      v.partial(
        v.object({
          mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesRequestSchema,
          sim_card_ids: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
              ],
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
            v.description('Multi requested SIM cards network preferences.'),
          ),
          errors: v.array(ErrorSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsRegisterSimCards: t.procedure
    .input(SIMCardRegistrationSchema)
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(SimpleSIMCardSchema),
            v.description('Successfully registered SIM cards.'),
          ),
          errors: v.array(ErrorSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsActionTelephonyCredentials: t.procedure
    .input(v.object({ action: v.picklist(['activate', 'deactivate']), 'filter[tag]': v.string() }))
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              credentials: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Amount of credentials affected'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
