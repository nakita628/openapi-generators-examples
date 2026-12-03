import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          proposals: v.pipe(
            v.array(ProposalSchema),
            v.description('The list of proposals to create.'),
          ),
          webPropertyCode: v.pipe(
            v.string(),
            v.description('Web property id of the seller creating these orders'),
          ),
        }),
      ),
    )
    .output(CreateOrdersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          pqlQuery: v.string(),
        }),
      ),
    )
    .output(GetOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdDeals: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        pqlQuery: v.optional(v.string()),
      }),
    )
    .output(GetOrderDealsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsDelete: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        dealIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of deals to delete for a given proposal'),
          ),
        ),
        proposalRevisionNumber: v.optional(
          v.pipe(v.string(), v.description('The last known proposal revision number.')),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
        ),
      }),
    )
    .output(DeleteOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsInsert: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        deals: v.optional(
          v.pipe(v.array(MarketplaceDealSchema), v.description('The list of deals to add')),
        ),
        proposalRevisionNumber: v.optional(
          v.pipe(v.string(), v.description('The last known proposal revision number.')),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
        ),
      }),
    )
    .output(AddOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsUpdate: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        deals: v.optional(
          v.pipe(
            v.array(MarketplaceDealSchema),
            v.description(
              'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
            ),
          ),
        ),
        proposal: v.optional(
          v.pipe(
            ProposalSchema,
            v.description(
              'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
            ),
          ),
        ),
        proposalRevisionNumber: v.optional(
          v.pipe(v.string(), v.description('The last known revision number for the proposal.')),
        ),
        updateAction: v.optional(
          v.pipe(v.string(), v.description('Indicates an optional action to take on the proposal')),
        ),
      }),
    )
    .output(EditAllOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdNotes: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        pqlQuery: v.optional(v.string()),
      }),
    )
    .output(GetOrderNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdNotesInsert: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        notes: v.optional(
          v.pipe(v.array(MarketplaceNoteSchema), v.description('The list of notes to add.')),
        ),
      }),
    )
    .output(AddOrderNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdSetupcomplete: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        revisionNumber: v.string(),
        updateAction: v.picklist([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        billedBuyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description(
              'Reference to the buyer that will get billed for this proposal. (readonly)',
            ),
          ),
        ),
        buyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description('Reference to the buyer on the proposal. (readonly, except on create)'),
          ),
        ),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the buyer. (seller-readonly)'),
          ),
        ),
        buyerPrivateData: v.optional(
          v.pipe(PrivateDataSchema, v.description('Private data for buyer. (hidden from seller).')),
        ),
        dbmAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of DBM advertisers permission to this proposal.'),
          ),
        ),
        hasBuyerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
            ),
          ),
        ),
        hasSellerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
            ),
          ),
        ),
        inventorySource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'What exchange will provide this inventory (readonly, except on create).',
            ),
          ),
        ),
        isRenegotiating: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if the proposal is being renegotiated (readonly).'),
          ),
        ),
        isSetupComplete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adexchangebuyer#proposal'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(MarketplaceLabelSchema),
            v.description('List of labels associated with the proposal. (readonly)'),
          ),
        ),
        lastUpdaterOrCommentorRole: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name for the proposal (updatable)')),
        ),
        negotiationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
          ),
        ),
        originatorRole: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
          ),
        ),
        privateAuctionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional private auction id if this proposal is a private auction proposal.',
            ),
          ),
        ),
        proposalState: v.optional(
          v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
        ),
        revisionTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time (ms since epoch) when the proposal was last revised (readonly).',
            ),
          ),
        ),
        seller: v.optional(
          v.pipe(
            SellerSchema,
            v.description('Reference to the seller on the proposal. (readonly, except on create)'),
          ),
        ),
        sellerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the seller (buyer-readonly).'),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        proposalId: v.string(),
        revisionNumber: v.string(),
        updateAction: v.picklist([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        billedBuyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description(
              'Reference to the buyer that will get billed for this proposal. (readonly)',
            ),
          ),
        ),
        buyer: v.optional(
          v.pipe(
            BuyerSchema,
            v.description('Reference to the buyer on the proposal. (readonly, except on create)'),
          ),
        ),
        buyerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the buyer. (seller-readonly)'),
          ),
        ),
        buyerPrivateData: v.optional(
          v.pipe(PrivateDataSchema, v.description('Private data for buyer. (hidden from seller).')),
        ),
        dbmAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of DBM advertisers permission to this proposal.'),
          ),
        ),
        hasBuyerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
            ),
          ),
        ),
        hasSellerSignedOff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
            ),
          ),
        ),
        inventorySource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'What exchange will provide this inventory (readonly, except on create).',
            ),
          ),
        ),
        isRenegotiating: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if the proposal is being renegotiated (readonly).'),
          ),
        ),
        isSetupComplete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adexchangebuyer#proposal'),
          v.description(
            'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(MarketplaceLabelSchema),
            v.description('List of labels associated with the proposal. (readonly)'),
          ),
        ),
        lastUpdaterOrCommentorRole: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name for the proposal (updatable)')),
        ),
        negotiationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional negotiation id if this proposal is a preferred deal proposal.'),
          ),
        ),
        originatorRole: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates whether the buyer/seller created the proposal.(readonly)'),
          ),
        ),
        privateAuctionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional private auction id if this proposal is a private auction proposal.',
            ),
          ),
        ),
        proposalState: v.optional(
          v.pipe(v.string(), v.description('The current state of the proposal. (readonly)')),
        ),
        revisionTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time (ms since epoch) when the proposal was last revised (readonly).',
            ),
          ),
        ),
        seller: v.optional(
          v.pipe(
            SellerSchema,
            v.description('Reference to the seller on the proposal. (readonly, except on create)'),
          ),
        ),
        sellerContacts: v.optional(
          v.pipe(
            v.array(ContactInformationSchema),
            v.description('Optional contact information of the seller (buyer-readonly).'),
          ),
        ),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
