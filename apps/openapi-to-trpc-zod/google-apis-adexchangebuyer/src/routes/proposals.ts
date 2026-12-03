import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposals: z
          .array(ProposalSchema)
          .meta({ description: 'The list of proposals to create.' })
          .exactOptional(),
        webPropertyCode: z
          .string()
          .meta({ description: 'Web property id of the seller creating these orders' })
          .exactOptional(),
      }),
    )
    .output(CreateOrdersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsSearch: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        pqlQuery: z.string().exactOptional(),
      }),
    )
    .output(GetOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdDeals: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        pqlQuery: z.string().exactOptional(),
      }),
    )
    .output(GetOrderDealsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsDelete: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        dealIds: z
          .array(z.string())
          .meta({ description: 'List of deals to delete for a given proposal' })
          .exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The last known proposal revision number.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'Indicates an optional action to take on the proposal' })
          .exactOptional(),
      }),
    )
    .output(DeleteOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsInsert: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        deals: z
          .array(MarketplaceDealSchema)
          .meta({ description: 'The list of deals to add' })
          .exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The last known proposal revision number.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'Indicates an optional action to take on the proposal' })
          .exactOptional(),
      }),
    )
    .output(AddOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsUpdate: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        deals: z
          .array(MarketplaceDealSchema)
          .meta({
            description:
              'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
          })
          .exactOptional(),
        proposal: ProposalSchema.meta({
          description:
            'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
        }).exactOptional(),
        proposalRevisionNumber: z
          .string()
          .meta({ description: 'The last known revision number for the proposal.' })
          .exactOptional(),
        updateAction: z
          .string()
          .meta({ description: 'Indicates an optional action to take on the proposal' })
          .exactOptional(),
      }),
    )
    .output(EditAllOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdNotes: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        pqlQuery: z.string().exactOptional(),
      }),
    )
    .output(GetOrderNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdNotesInsert: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        notes: z
          .array(MarketplaceNoteSchema)
          .meta({ description: 'The list of notes to add.' })
          .exactOptional(),
      }),
    )
    .output(AddOrderNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdSetupcomplete: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        revisionNumber: z.string(),
        updateAction: z.enum([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        billedBuyer: BuyerSchema.meta({
          description: 'Reference to the buyer that will get billed for this proposal. (readonly)',
        }).exactOptional(),
        buyer: BuyerSchema.meta({
          description: 'Reference to the buyer on the proposal. (readonly, except on create)',
        }).exactOptional(),
        buyerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
          .exactOptional(),
        buyerPrivateData: PrivateDataSchema.meta({
          description: 'Private data for buyer. (hidden from seller).',
        }).exactOptional(),
        dbmAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
          .exactOptional(),
        hasBuyerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
          })
          .exactOptional(),
        hasSellerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
          })
          .exactOptional(),
        inventorySource: z
          .string()
          .meta({
            description: 'What exchange will provide this inventory (readonly, except on create).',
          })
          .exactOptional(),
        isRenegotiating: z
          .boolean()
          .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
          .exactOptional(),
        isSetupComplete: z
          .boolean()
          .meta({
            description:
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#proposal')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          })
          .exactOptional(),
        labels: z
          .array(MarketplaceLabelSchema)
          .meta({ description: 'List of labels associated with the proposal. (readonly)' })
          .exactOptional(),
        lastUpdaterOrCommentorRole: z
          .string()
          .meta({
            description:
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name for the proposal (updatable)' })
          .exactOptional(),
        negotiationId: z
          .string()
          .meta({
            description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
          })
          .exactOptional(),
        originatorRole: z
          .string()
          .meta({
            description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
          })
          .exactOptional(),
        privateAuctionId: z
          .string()
          .meta({
            description:
              'Optional private auction id if this proposal is a private auction proposal.',
          })
          .exactOptional(),
        proposalState: z
          .string()
          .meta({ description: 'The current state of the proposal. (readonly)' })
          .exactOptional(),
        revisionTimeMs: z
          .string()
          .meta({
            description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
          })
          .exactOptional(),
        seller: SellerSchema.meta({
          description: 'Reference to the seller on the proposal. (readonly, except on create)',
        }).exactOptional(),
        sellerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        proposalId: z.string(),
        revisionNumber: z.string(),
        updateAction: z.enum([
          'accept',
          'cancel',
          'propose',
          'proposeAndAccept',
          'unknownAction',
          'updateNonTerms',
        ]),
        billedBuyer: BuyerSchema.meta({
          description: 'Reference to the buyer that will get billed for this proposal. (readonly)',
        }).exactOptional(),
        buyer: BuyerSchema.meta({
          description: 'Reference to the buyer on the proposal. (readonly, except on create)',
        }).exactOptional(),
        buyerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the buyer. (seller-readonly)' })
          .exactOptional(),
        buyerPrivateData: PrivateDataSchema.meta({
          description: 'Private data for buyer. (hidden from seller).',
        }).exactOptional(),
        dbmAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'IDs of DBM advertisers permission to this proposal.' })
          .exactOptional(),
        hasBuyerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
          })
          .exactOptional(),
        hasSellerSignedOff: z
          .boolean()
          .meta({
            description:
              'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
          })
          .exactOptional(),
        inventorySource: z
          .string()
          .meta({
            description: 'What exchange will provide this inventory (readonly, except on create).',
          })
          .exactOptional(),
        isRenegotiating: z
          .boolean()
          .meta({ description: 'True if the proposal is being renegotiated (readonly).' })
          .exactOptional(),
        isSetupComplete: z
          .boolean()
          .meta({
            description:
              'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#proposal')
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
          })
          .exactOptional(),
        labels: z
          .array(MarketplaceLabelSchema)
          .meta({ description: 'List of labels associated with the proposal. (readonly)' })
          .exactOptional(),
        lastUpdaterOrCommentorRole: z
          .string()
          .meta({
            description:
              'The role of the last user that either updated the proposal or left a comment. (readonly)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name for the proposal (updatable)' })
          .exactOptional(),
        negotiationId: z
          .string()
          .meta({
            description: 'Optional negotiation id if this proposal is a preferred deal proposal.',
          })
          .exactOptional(),
        originatorRole: z
          .string()
          .meta({
            description: 'Indicates whether the buyer/seller created the proposal.(readonly)',
          })
          .exactOptional(),
        privateAuctionId: z
          .string()
          .meta({
            description:
              'Optional private auction id if this proposal is a private auction proposal.',
          })
          .exactOptional(),
        proposalState: z
          .string()
          .meta({ description: 'The current state of the proposal. (readonly)' })
          .exactOptional(),
        revisionTimeMs: z
          .string()
          .meta({
            description: 'The time (ms since epoch) when the proposal was last revised (readonly).',
          })
          .exactOptional(),
        seller: SellerSchema.meta({
          description: 'Reference to the seller on the proposal. (readonly, except on create)',
        }).exactOptional(),
        sellerContacts: z
          .array(ContactInformationSchema)
          .meta({ description: 'Optional contact information of the seller (buyer-readonly).' })
          .exactOptional(),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
