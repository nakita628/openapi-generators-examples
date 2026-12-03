import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddOrderDealsResponseSchema,
  AddOrderNotesResponseSchema,
  BuyerSchema,
  ContactInformationSchema,
  CreateOrdersResponseSchema,
  DeleteOrderDealsResponseSchema,
  EditAllOrderDealsResponseSchema,
  GetOrderDealsResponseSchema,
  GetOrderNotesResponseSchema,
  GetOrdersResponseSchema,
  MarketplaceDealSchema,
  MarketplaceLabelSchema,
  MarketplaceNoteSchema,
  PrivateDataSchema,
  ProposalSchema,
  SellerSchema,
} from '../components'

const t = initTRPC.create()

export const proposalsRouter = t.router({
  postProposalsInsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposals: Schema.optionalKey(
            Schema.Array(ProposalSchema).annotate({
              description: 'The list of proposals to create.',
            }),
          ),
          webPropertyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Web property id of the seller creating these orders',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOrdersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          pqlQuery: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdDeals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          pqlQuery: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrderDealsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          dealIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of deals to delete for a given proposal',
            }),
          ),
          proposalRevisionNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'The last known proposal revision number.' }),
          ),
          updateAction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates an optional action to take on the proposal',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOrderDealsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsInsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          deals: Schema.optionalKey(
            Schema.Array(MarketplaceDealSchema).annotate({
              description: 'The list of deals to add',
            }),
          ),
          proposalRevisionNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'The last known proposal revision number.' }),
          ),
          updateAction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates an optional action to take on the proposal',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddOrderDealsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          deals: Schema.optionalKey(
            Schema.Array(MarketplaceDealSchema).annotate({
              description:
                'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
            }),
          ),
          proposal: Schema.optionalKey(
            ProposalSchema.annotate({
              description:
                'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
            }),
          ),
          proposalRevisionNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The last known revision number for the proposal.',
            }),
          ),
          updateAction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates an optional action to take on the proposal',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditAllOrderDealsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          pqlQuery: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrderNotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdNotesInsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          notes: Schema.optionalKey(
            Schema.Array(MarketplaceNoteSchema).annotate({
              description: 'The list of notes to add.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddOrderNotesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdSetupcomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          revisionNumber: Schema.String,
          updateAction: Schema.Literals([
            'accept',
            'cancel',
            'propose',
            'proposeAndAccept',
            'unknownAction',
            'updateNonTerms',
          ]),
          billedBuyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description:
                'Reference to the buyer that will get billed for this proposal. (readonly)',
            }),
          ),
          buyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description: 'Reference to the buyer on the proposal. (readonly, except on create)',
            }),
          ),
          buyerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Optional contact information of the buyer. (seller-readonly)',
            }),
          ),
          buyerPrivateData: Schema.optionalKey(
            PrivateDataSchema.annotate({
              description: 'Private data for buyer. (hidden from seller).',
            }),
          ),
          dbmAdvertiserIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of DBM advertisers permission to this proposal.',
            }),
          ),
          hasBuyerSignedOff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
            }),
          ),
          hasSellerSignedOff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
            }),
          ),
          inventorySource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'What exchange will provide this inventory (readonly, except on create).',
            }),
          ),
          isRenegotiating: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the proposal is being renegotiated (readonly).',
            }),
          ),
          isSetupComplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#proposal')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          }),
          labels: Schema.optionalKey(
            Schema.Array(MarketplaceLabelSchema).annotate({
              description: 'List of labels associated with the proposal. (readonly)',
            }),
          ),
          lastUpdaterOrCommentorRole: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role of the last user that either updated the proposal or left a comment. (readonly)',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the proposal (updatable)' }),
          ),
          negotiationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
            }),
          ),
          originatorRole: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
            }),
          ),
          privateAuctionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional private auction id if this proposal is a private auction proposal.',
            }),
          ),
          proposalState: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current state of the proposal. (readonly)',
            }),
          ),
          revisionTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time (ms since epoch) when the proposal was last revised (readonly).',
            }),
          ),
          seller: Schema.optionalKey(
            SellerSchema.annotate({
              description: 'Reference to the seller on the proposal. (readonly, except on create)',
            }),
          ),
          sellerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Optional contact information of the seller (buyer-readonly).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          proposalId: Schema.String,
          revisionNumber: Schema.String,
          updateAction: Schema.Literals([
            'accept',
            'cancel',
            'propose',
            'proposeAndAccept',
            'unknownAction',
            'updateNonTerms',
          ]),
          billedBuyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description:
                'Reference to the buyer that will get billed for this proposal. (readonly)',
            }),
          ),
          buyer: Schema.optionalKey(
            BuyerSchema.annotate({
              description: 'Reference to the buyer on the proposal. (readonly, except on create)',
            }),
          ),
          buyerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Optional contact information of the buyer. (seller-readonly)',
            }),
          ),
          buyerPrivateData: Schema.optionalKey(
            PrivateDataSchema.annotate({
              description: 'Private data for buyer. (hidden from seller).',
            }),
          ),
          dbmAdvertiserIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of DBM advertisers permission to this proposal.',
            }),
          ),
          hasBuyerSignedOff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
            }),
          ),
          hasSellerSignedOff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
            }),
          ),
          inventorySource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'What exchange will provide this inventory (readonly, except on create).',
            }),
          ),
          isRenegotiating: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the proposal is being renegotiated (readonly).',
            }),
          ),
          isSetupComplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#proposal')),
          ).annotate({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          }),
          labels: Schema.optionalKey(
            Schema.Array(MarketplaceLabelSchema).annotate({
              description: 'List of labels associated with the proposal. (readonly)',
            }),
          ),
          lastUpdaterOrCommentorRole: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role of the last user that either updated the proposal or left a comment. (readonly)',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the proposal (updatable)' }),
          ),
          negotiationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
            }),
          ),
          originatorRole: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
            }),
          ),
          privateAuctionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional private auction id if this proposal is a private auction proposal.',
            }),
          ),
          proposalState: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current state of the proposal. (readonly)',
            }),
          ),
          revisionTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time (ms since epoch) when the proposal was last revised (readonly).',
            }),
          ),
          seller: Schema.optionalKey(
            SellerSchema.annotate({
              description: 'Reference to the seller on the proposal. (readonly, except on create)',
            }),
          ),
          sellerContacts: Schema.optionalKey(
            Schema.Array(ContactInformationSchema).annotate({
              description: 'Optional contact information of the seller (buyer-readonly).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProposalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
