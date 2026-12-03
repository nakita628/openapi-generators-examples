import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivationOptionsSchema,
  ActivationStatusSchema,
  AirportInfoSchema,
  AppLinkDataSchema,
  BarcodeSchema,
  BoardingAndSeatingInfoSchema,
  BoardingAndSeatingPolicySchema,
  CallbackOptionsSchema,
  ClassTemplateInfoSchema,
  DateTimeSchema,
  DeviceContextSchema,
  DiscoverableProgramSchema,
  EventDateTimeSchema,
  EventReservationInfoSchema,
  EventSeatSchema,
  EventTicketClassAddMessageResponseSchema,
  EventTicketClassListResponseSchema,
  EventTicketClassSchema,
  EventTicketObjectAddMessageResponseSchema,
  EventTicketObjectListResponseSchema,
  EventTicketObjectSchema,
  EventVenueSchema,
  FlightClassAddMessageResponseSchema,
  FlightClassListResponseSchema,
  FlightClassSchema,
  FlightHeaderSchema,
  FlightObjectAddMessageResponseSchema,
  FlightObjectListResponseSchema,
  FlightObjectSchema,
  GenericClassListResponseSchema,
  GenericClassSchema,
  GenericObjectListResponseSchema,
  GenericObjectSchema,
  GiftCardClassAddMessageResponseSchema,
  GiftCardClassListResponseSchema,
  GiftCardClassSchema,
  GiftCardObjectAddMessageResponseSchema,
  GiftCardObjectListResponseSchema,
  GiftCardObjectSchema,
  GroupingInfoSchema,
  ImageModuleDataSchema,
  ImageSchema,
  InfoModuleDataSchema,
  IssuerContactInfoSchema,
  IssuerListResponseSchema,
  IssuerSchema,
  IssuerToUserInfoSchema,
  JwtInsertResponseSchema,
  LatLongPointSchema,
  LinksModuleDataSchema,
  LocalizedStringSchema,
  LoyaltyClassAddMessageResponseSchema,
  LoyaltyClassListResponseSchema,
  LoyaltyClassSchema,
  LoyaltyObjectAddMessageResponseSchema,
  LoyaltyObjectListResponseSchema,
  LoyaltyObjectSchema,
  LoyaltyPointsSchema,
  MessageSchema,
  ModifyLinkedOfferObjectsSchema,
  MoneySchema,
  NotificationsSchema,
  OfferClassAddMessageResponseSchema,
  OfferClassListResponseSchema,
  OfferClassSchema,
  OfferObjectAddMessageResponseSchema,
  OfferObjectListResponseSchema,
  OfferObjectSchema,
  PassConstraintsSchema,
  PermissionSchema,
  PermissionsSchema,
  PrivateTextSchema,
  PrivateUriSchema,
  PurchaseDetailsSchema,
  ReservationInfoSchema,
  ReviewSchema,
  RotatingBarcodeSchema,
  SecurityAnimationSchema,
  SmartTapMerchantDataSchema,
  SmartTapSchema,
  TextModuleDataSchema,
  TicketLegSchema,
  TicketRestrictionsSchema,
  TimeIntervalSchema,
  TransitClassAddMessageResponseSchema,
  TransitClassListResponseSchema,
  TransitClassSchema,
  TransitObjectAddMessageResponseSchema,
  TransitObjectListResponseSchema,
  TransitObjectSchema,
  UploadPrivateDataResponseSchema,
  UploadPrivateImageResponseSchema,
  UriSchema,
} from '../components'

const t = initTRPC.create()

export const walletobjectsRouter = t.router({
  getWalletobjectsV1EventTicketClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(EventTicketClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        confirmationCodeLabel: z
          .enum([
            'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
            'CONFIRMATION_CODE',
            'confirmationCode',
            'CONFIRMATION_NUMBER',
            'confirmationNumber',
            'ORDER_NUMBER',
            'orderNumber',
            'RESERVATION_NUMBER',
            'reservationNumber',
          ])
          .meta({
            description:
              'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
          })
          .exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
        }).exactOptional(),
        customGateLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
        }).exactOptional(),
        customRowLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
        }).exactOptional(),
        customSeatLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
        }).exactOptional(),
        customSectionLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
        }).exactOptional(),
        dateTime: EventDateTimeSchema.meta({
          description: 'The date & time information of the event.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        eventId: z
          .string()
          .meta({
            description:
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
          })
          .exactOptional(),
        eventName: LocalizedStringSchema.meta({
          description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
        }).exactOptional(),
        finePrint: LocalizedStringSchema.meta({
          description: 'The fine print, terms, or conditions of the ticket.',
        }).exactOptional(),
        gateLabel: z
          .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
          .meta({
            description:
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.meta({
          description:
            'The logo image of the ticket. This image is displayed in the card detail view of the app.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        rowLabel: z
          .enum(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row'])
          .meta({
            description:
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
          })
          .exactOptional(),
        seatLabel: z
          .enum(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat'])
          .meta({
            description:
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
          })
          .exactOptional(),
        sectionLabel: z
          .enum(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater'])
          .meta({
            description:
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        venue: EventVenueSchema.meta({ description: 'Event venue details.' }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the event ticket.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(EventTicketClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        confirmationCodeLabel: z
          .enum([
            'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
            'CONFIRMATION_CODE',
            'confirmationCode',
            'CONFIRMATION_NUMBER',
            'confirmationNumber',
            'ORDER_NUMBER',
            'orderNumber',
            'RESERVATION_NUMBER',
            'reservationNumber',
          ])
          .meta({
            description:
              'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
          })
          .exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
        }).exactOptional(),
        customGateLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
        }).exactOptional(),
        customRowLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
        }).exactOptional(),
        customSeatLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
        }).exactOptional(),
        customSectionLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
        }).exactOptional(),
        dateTime: EventDateTimeSchema.meta({
          description: 'The date & time information of the event.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        eventId: z
          .string()
          .meta({
            description:
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
          })
          .exactOptional(),
        eventName: LocalizedStringSchema.meta({
          description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
        }).exactOptional(),
        finePrint: LocalizedStringSchema.meta({
          description: 'The fine print, terms, or conditions of the ticket.',
        }).exactOptional(),
        gateLabel: z
          .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
          .meta({
            description:
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.meta({
          description:
            'The logo image of the ticket. This image is displayed in the card detail view of the app.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        rowLabel: z
          .enum(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row'])
          .meta({
            description:
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
          })
          .exactOptional(),
        seatLabel: z
          .enum(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat'])
          .meta({
            description:
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
          })
          .exactOptional(),
        sectionLabel: z
          .enum(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater'])
          .meta({
            description:
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        venue: EventVenueSchema.meta({ description: 'Event venue details.' }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the event ticket.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        confirmationCodeLabel: z
          .enum([
            'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
            'CONFIRMATION_CODE',
            'confirmationCode',
            'CONFIRMATION_NUMBER',
            'confirmationNumber',
            'ORDER_NUMBER',
            'orderNumber',
            'RESERVATION_NUMBER',
            'reservationNumber',
          ])
          .meta({
            description:
              'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
          })
          .exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
        }).exactOptional(),
        customGateLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
        }).exactOptional(),
        customRowLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
        }).exactOptional(),
        customSeatLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
        }).exactOptional(),
        customSectionLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
        }).exactOptional(),
        dateTime: EventDateTimeSchema.meta({
          description: 'The date & time information of the event.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        eventId: z
          .string()
          .meta({
            description:
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
          })
          .exactOptional(),
        eventName: LocalizedStringSchema.meta({
          description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
        }).exactOptional(),
        finePrint: LocalizedStringSchema.meta({
          description: 'The fine print, terms, or conditions of the ticket.',
        }).exactOptional(),
        gateLabel: z
          .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
          .meta({
            description:
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.meta({
          description:
            'The logo image of the ticket. This image is displayed in the card detail view of the app.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        rowLabel: z
          .enum(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row'])
          .meta({
            description:
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
          })
          .exactOptional(),
        seatLabel: z
          .enum(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat'])
          .meta({
            description:
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
          })
          .exactOptional(),
        sectionLabel: z
          .enum(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater'])
          .meta({
            description:
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        venue: EventVenueSchema.meta({ description: 'Event venue details.' }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the event ticket.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClassResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(EventTicketClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(EventTicketObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: EventTicketClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        faceValue: MoneySchema.meta({
          description:
            'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
        }).exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
          })
          .exactOptional(),
        linkedOfferIds: z
          .array(z.string())
          .meta({
            description:
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        reservationInfo: EventReservationInfoSchema.meta({
          description:
            'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        seatInfo: EventSeatSchema.meta({
          description: 'Seating details for this ticket.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        ticketHolderName: z
          .string()
          .meta({
            description:
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
          })
          .exactOptional(),
        ticketNumber: z
          .string()
          .meta({
            description:
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
          })
          .exactOptional(),
        ticketType: LocalizedStringSchema.meta({
          description:
            'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
        }).exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(EventTicketObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: EventTicketClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        faceValue: MoneySchema.meta({
          description:
            'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
        }).exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
          })
          .exactOptional(),
        linkedOfferIds: z
          .array(z.string())
          .meta({
            description:
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        reservationInfo: EventReservationInfoSchema.meta({
          description:
            'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        seatInfo: EventSeatSchema.meta({
          description: 'Seating details for this ticket.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        ticketHolderName: z
          .string()
          .meta({
            description:
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
          })
          .exactOptional(),
        ticketNumber: z
          .string()
          .meta({
            description:
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
          })
          .exactOptional(),
        ticketType: LocalizedStringSchema.meta({
          description:
            'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
        }).exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: EventTicketClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        faceValue: MoneySchema.meta({
          description:
            'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
        }).exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
          })
          .exactOptional(),
        linkedOfferIds: z
          .array(z.string())
          .meta({
            description:
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        reservationInfo: EventReservationInfoSchema.meta({
          description:
            'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        seatInfo: EventSeatSchema.meta({
          description: 'Seating details for this ticket.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        ticketHolderName: z
          .string()
          .meta({
            description:
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
          })
          .exactOptional(),
        ticketNumber: z
          .string()
          .meta({
            description:
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
          })
          .exactOptional(),
        ticketType: LocalizedStringSchema.meta({
          description:
            'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
        }).exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(EventTicketObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        linkedOfferObjectIds: ModifyLinkedOfferObjectsSchema.meta({
          description: 'The linked offer object ids to add or remove from the object.',
        }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(FlightClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.meta({
          description:
            'Policies for boarding and seating. These will inform which labels will be shown to users.',
        }).exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        destination: AirportInfoSchema.meta({
          description: 'Required. Destination airport.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        flightHeader: FlightHeaderSchema.meta({
          description: 'Required. Information about the flight carrier and number.',
        }).exactOptional(),
        flightStatus: z
          .enum([
            'FLIGHT_STATUS_UNSPECIFIED',
            'SCHEDULED',
            'scheduled',
            'ACTIVE',
            'active',
            'LANDED',
            'landed',
            'CANCELLED',
            'cancelled',
            'REDIRECTED',
            'redirected',
            'DIVERTED',
            'diverted',
          ])
          .meta({
            description:
              'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
          })
          .exactOptional(),
        languageOverride: z
          .string()
          .meta({
            description:
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localBoardingDateTime: z
          .string()
          .meta({
            description:
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localEstimatedOrActualArrivalDateTime: z
          .string()
          .meta({
            description:
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localEstimatedOrActualDepartureDateTime: z
          .string()
          .meta({
            description:
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localGateClosingDateTime: z
          .string()
          .meta({
            description:
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
          })
          .exactOptional(),
        localScheduledArrivalDateTime: z
          .string()
          .meta({
            description:
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localScheduledDepartureDateTime: z
          .string()
          .meta({
            description:
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
          })
          .exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        origin: AirportInfoSchema.meta({
          description: 'Required. Origin airport.',
        }).exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the boarding pass.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(FlightClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.meta({
          description:
            'Policies for boarding and seating. These will inform which labels will be shown to users.',
        }).exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        destination: AirportInfoSchema.meta({
          description: 'Required. Destination airport.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        flightHeader: FlightHeaderSchema.meta({
          description: 'Required. Information about the flight carrier and number.',
        }).exactOptional(),
        flightStatus: z
          .enum([
            'FLIGHT_STATUS_UNSPECIFIED',
            'SCHEDULED',
            'scheduled',
            'ACTIVE',
            'active',
            'LANDED',
            'landed',
            'CANCELLED',
            'cancelled',
            'REDIRECTED',
            'redirected',
            'DIVERTED',
            'diverted',
          ])
          .meta({
            description:
              'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
          })
          .exactOptional(),
        languageOverride: z
          .string()
          .meta({
            description:
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localBoardingDateTime: z
          .string()
          .meta({
            description:
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localEstimatedOrActualArrivalDateTime: z
          .string()
          .meta({
            description:
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localEstimatedOrActualDepartureDateTime: z
          .string()
          .meta({
            description:
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localGateClosingDateTime: z
          .string()
          .meta({
            description:
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
          })
          .exactOptional(),
        localScheduledArrivalDateTime: z
          .string()
          .meta({
            description:
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localScheduledDepartureDateTime: z
          .string()
          .meta({
            description:
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
          })
          .exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        origin: AirportInfoSchema.meta({
          description: 'Required. Origin airport.',
        }).exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the boarding pass.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.meta({
          description:
            'Policies for boarding and seating. These will inform which labels will be shown to users.',
        }).exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        destination: AirportInfoSchema.meta({
          description: 'Required. Destination airport.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        flightHeader: FlightHeaderSchema.meta({
          description: 'Required. Information about the flight carrier and number.',
        }).exactOptional(),
        flightStatus: z
          .enum([
            'FLIGHT_STATUS_UNSPECIFIED',
            'SCHEDULED',
            'scheduled',
            'ACTIVE',
            'active',
            'LANDED',
            'landed',
            'CANCELLED',
            'cancelled',
            'REDIRECTED',
            'redirected',
            'DIVERTED',
            'diverted',
          ])
          .meta({
            description:
              'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
          })
          .exactOptional(),
        languageOverride: z
          .string()
          .meta({
            description:
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localBoardingDateTime: z
          .string()
          .meta({
            description:
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localEstimatedOrActualArrivalDateTime: z
          .string()
          .meta({
            description:
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localEstimatedOrActualDepartureDateTime: z
          .string()
          .meta({
            description:
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localGateClosingDateTime: z
          .string()
          .meta({
            description:
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
          })
          .exactOptional(),
        localScheduledArrivalDateTime: z
          .string()
          .meta({
            description:
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
          })
          .exactOptional(),
        localScheduledDepartureDateTime: z
          .string()
          .meta({
            description:
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
          })
          .exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        origin: AirportInfoSchema.meta({
          description: 'Required. Origin airport.',
        }).exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the boarding pass.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClassResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(FlightClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(FlightObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.meta({
          description: 'Passenger specific information about boarding and seating.',
        }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: FlightClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        passengerName: z
          .string()
          .meta({
            description:
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
          })
          .exactOptional(),
        reservationInfo: ReservationInfoSchema.meta({
          description: 'Required. Information about flight reservation.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        securityProgramLogo: ImageSchema.meta({
          description: 'An image for the security program that applies to the passenger.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(FlightObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.meta({
          description: 'Passenger specific information about boarding and seating.',
        }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: FlightClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        passengerName: z
          .string()
          .meta({
            description:
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
          })
          .exactOptional(),
        reservationInfo: ReservationInfoSchema.meta({
          description: 'Required. Information about flight reservation.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        securityProgramLogo: ImageSchema.meta({
          description: 'An image for the security program that applies to the passenger.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.meta({
          description: 'Passenger specific information about boarding and seating.',
        }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: FlightClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        passengerName: z
          .string()
          .meta({
            description:
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
          })
          .exactOptional(),
        reservationInfo: ReservationInfoSchema.meta({
          description: 'Required. Information about flight reservation.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        securityProgramLogo: ImageSchema.meta({
          description: 'An image for the security program that applies to the passenger.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObjectResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(FlightObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GenericClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        }).exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the generic pass.' })
          .exactOptional(),
      }),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(GenericClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        }).exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the generic pass.' })
          .exactOptional(),
      }),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        }).exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the generic pass.' })
          .exactOptional(),
      }),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GenericObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description:
            'Information about the partner app link. The maximum number of these fields displayed is 10.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({
          description:
            'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
        }).exactOptional(),
        cardTitle: LocalizedStringSchema.meta({
          description:
            'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
        }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
          })
          .exactOptional(),
        genericType: z
          .literal('GENERIC_TYPE_UNSPECIFIED')
          .meta({ description: 'Specify which `GenericType` the card belongs to. Deprecated.' })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        header: LocalizedStringSchema.meta({
          description:
            'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
        }).exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        }).exactOptional(),
        logo: ImageSchema.meta({
          description:
            'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
        }).exactOptional(),
        notifications: NotificationsSchema.meta({
          description: 'The notification settings that are enabled for this object.',
        }).exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode settings/details.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
          })
          .exactOptional(),
        subheader: LocalizedStringSchema.meta({
          description:
            'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
        }).exactOptional(),
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(GenericObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description:
            'Information about the partner app link. The maximum number of these fields displayed is 10.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({
          description:
            'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
        }).exactOptional(),
        cardTitle: LocalizedStringSchema.meta({
          description:
            'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
        }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
          })
          .exactOptional(),
        genericType: z
          .literal('GENERIC_TYPE_UNSPECIFIED')
          .meta({ description: 'Specify which `GenericType` the card belongs to. Deprecated.' })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        header: LocalizedStringSchema.meta({
          description:
            'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
        }).exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        }).exactOptional(),
        logo: ImageSchema.meta({
          description:
            'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
        }).exactOptional(),
        notifications: NotificationsSchema.meta({
          description: 'The notification settings that are enabled for this object.',
        }).exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode settings/details.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
          })
          .exactOptional(),
        subheader: LocalizedStringSchema.meta({
          description:
            'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
        }).exactOptional(),
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description:
            'Information about the partner app link. The maximum number of these fields displayed is 10.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({
          description:
            'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
        }).exactOptional(),
        cardTitle: LocalizedStringSchema.meta({
          description:
            'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
        }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
          })
          .exactOptional(),
        genericType: z
          .literal('GENERIC_TYPE_UNSPECIFIED')
          .meta({ description: 'Specify which `GenericType` the card belongs to. Deprecated.' })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        header: LocalizedStringSchema.meta({
          description:
            'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
        }).exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        }).exactOptional(),
        logo: ImageSchema.meta({
          description:
            'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
        }).exactOptional(),
        notifications: NotificationsSchema.meta({
          description: 'The notification settings that are enabled for this object.',
        }).exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode settings/details.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
          })
          .exactOptional(),
        subheader: LocalizedStringSchema.meta({
          description:
            'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
        }).exactOptional(),
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GiftCardClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowBarcodeRedemption: z
          .boolean()
          .meta({
            description:
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
          })
          .exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        cardNumberLabel: z
          .string()
          .meta({ description: 'The label to display for the card number, such as "Card Number".' })
          .exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        eventNumberLabel: z
          .string()
          .meta({ description: 'The label to display for event number, such as "Target Event #".' })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedCardNumberLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the card_number_label.',
        }).exactOptional(),
        localizedEventNumberLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the event_number_label.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedMerchantName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedPinLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the pin_label.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        merchantName: z
          .string()
          .meta({
            description:
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        pinLabel: z
          .string()
          .meta({ description: 'The label to display for the PIN, such as "4-digit PIN".' })
          .exactOptional(),
        programLogo: ImageSchema.meta({
          description:
            'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
        }).exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the gift card.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(GiftCardClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowBarcodeRedemption: z
          .boolean()
          .meta({
            description:
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
          })
          .exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        cardNumberLabel: z
          .string()
          .meta({ description: 'The label to display for the card number, such as "Card Number".' })
          .exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        eventNumberLabel: z
          .string()
          .meta({ description: 'The label to display for event number, such as "Target Event #".' })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedCardNumberLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the card_number_label.',
        }).exactOptional(),
        localizedEventNumberLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the event_number_label.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedMerchantName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedPinLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the pin_label.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        merchantName: z
          .string()
          .meta({
            description:
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        pinLabel: z
          .string()
          .meta({ description: 'The label to display for the PIN, such as "4-digit PIN".' })
          .exactOptional(),
        programLogo: ImageSchema.meta({
          description:
            'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
        }).exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the gift card.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowBarcodeRedemption: z
          .boolean()
          .meta({
            description:
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
          })
          .exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        cardNumberLabel: z
          .string()
          .meta({ description: 'The label to display for the card number, such as "Card Number".' })
          .exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        eventNumberLabel: z
          .string()
          .meta({ description: 'The label to display for event number, such as "Target Event #".' })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedCardNumberLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the card_number_label.',
        }).exactOptional(),
        localizedEventNumberLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the event_number_label.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedMerchantName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedPinLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the pin_label.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        merchantName: z
          .string()
          .meta({
            description:
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        pinLabel: z
          .string()
          .meta({ description: 'The label to display for the PIN, such as "4-digit PIN".' })
          .exactOptional(),
        programLogo: ImageSchema.meta({
          description:
            'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
        }).exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the gift card.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClassResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(GiftCardClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GiftCardObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        balance: MoneySchema.meta({ description: "The card's monetary balance." }).exactOptional(),
        balanceUpdateTime: DateTimeSchema.meta({
          description:
            'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        cardNumber: z
          .string()
          .meta({ description: "Required. The card's number." })
          .exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: GiftCardClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        eventNumber: z
          .string()
          .meta({
            description: "The card's event number, an optional field used by some gift cards.",
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(GiftCardObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        balance: MoneySchema.meta({ description: "The card's monetary balance." }).exactOptional(),
        balanceUpdateTime: DateTimeSchema.meta({
          description:
            'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        cardNumber: z
          .string()
          .meta({ description: "Required. The card's number." })
          .exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: GiftCardClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        eventNumber: z
          .string()
          .meta({
            description: "The card's event number, an optional field used by some gift cards.",
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        balance: MoneySchema.meta({ description: "The card's monetary balance." }).exactOptional(),
        balanceUpdateTime: DateTimeSchema.meta({
          description:
            'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        cardNumber: z
          .string()
          .meta({ description: "Required. The card's number." })
          .exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: GiftCardClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        eventNumber: z
          .string()
          .meta({
            description: "The card's event number, an optional field used by some gift cards.",
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObjectResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(GiftCardObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1Issuer: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(IssuerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Issuer: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contactInfo: IssuerContactInfoSchema.meta({
          description: 'Issuer contact information.',
        }).exactOptional(),
        homepageUrl: z
          .string()
          .meta({ description: "URL for the issuer's home page." })
          .exactOptional(),
        issuerId: z
          .string()
          .meta({
            description:
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The account name of the issuer.' }).exactOptional(),
        smartTapMerchantData: SmartTapMerchantDataSchema.meta({
          description:
            'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        }).exactOptional(),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(IssuerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        contactInfo: IssuerContactInfoSchema.meta({
          description: 'Issuer contact information.',
        }).exactOptional(),
        homepageUrl: z
          .string()
          .meta({ description: "URL for the issuer's home page." })
          .exactOptional(),
        issuerId: z
          .string()
          .meta({
            description:
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The account name of the issuer.' }).exactOptional(),
        smartTapMerchantData: SmartTapMerchantDataSchema.meta({
          description:
            'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        }).exactOptional(),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        contactInfo: IssuerContactInfoSchema.meta({
          description: 'Issuer contact information.',
        }).exactOptional(),
        homepageUrl: z
          .string()
          .meta({ description: "URL for the issuer's home page." })
          .exactOptional(),
        issuerId: z
          .string()
          .meta({
            description:
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The account name of the issuer.' }).exactOptional(),
        smartTapMerchantData: SmartTapMerchantDataSchema.meta({
          description:
            'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        }).exactOptional(),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Jwt: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        jwt: z
          .string()
          .meta({
            description:
              'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
          })
          .exactOptional(),
      }),
    )
    .output(JwtInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(LoyaltyClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountIdLabel: z
          .string()
          .meta({
            description:
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        accountNameLabel: z
          .string()
          .meta({
            description:
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        discoverableProgram: DiscoverableProgramSchema.meta({
          description:
            'Information about how the class may be discovered and instantiated from within the Google Pay app.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedAccountIdLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedAccountNameLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedProgramName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedRewardsTier: LocalizedStringSchema.meta({
          description:
            'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedRewardsTierLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedSecondaryRewardsTier: LocalizedStringSchema.meta({
          description: 'Translated strings for the secondary_rewards_tier.',
        }).exactOptional(),
        localizedSecondaryRewardsTierLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the secondary_rewards_tier_label.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        programLogo: ImageSchema.meta({
          description:
            'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
        }).exactOptional(),
        programName: z
          .string()
          .meta({
            description:
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        rewardsTier: z
          .string()
          .meta({
            description:
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        rewardsTierLabel: z
          .string()
          .meta({
            description:
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        secondaryRewardsTier: z
          .string()
          .meta({ description: 'The secondary rewards tier, such as "Gold" or "Platinum."' })
          .exactOptional(),
        secondaryRewardsTierLabel: z
          .string()
          .meta({ description: 'The secondary rewards tier label, such as "Rewards Tier."' })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the loyalty card.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(LoyaltyClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        accountIdLabel: z
          .string()
          .meta({
            description:
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        accountNameLabel: z
          .string()
          .meta({
            description:
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        discoverableProgram: DiscoverableProgramSchema.meta({
          description:
            'Information about how the class may be discovered and instantiated from within the Google Pay app.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedAccountIdLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedAccountNameLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedProgramName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedRewardsTier: LocalizedStringSchema.meta({
          description:
            'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedRewardsTierLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedSecondaryRewardsTier: LocalizedStringSchema.meta({
          description: 'Translated strings for the secondary_rewards_tier.',
        }).exactOptional(),
        localizedSecondaryRewardsTierLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the secondary_rewards_tier_label.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        programLogo: ImageSchema.meta({
          description:
            'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
        }).exactOptional(),
        programName: z
          .string()
          .meta({
            description:
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        rewardsTier: z
          .string()
          .meta({
            description:
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        rewardsTierLabel: z
          .string()
          .meta({
            description:
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        secondaryRewardsTier: z
          .string()
          .meta({ description: 'The secondary rewards tier, such as "Gold" or "Platinum."' })
          .exactOptional(),
        secondaryRewardsTierLabel: z
          .string()
          .meta({ description: 'The secondary rewards tier label, such as "Rewards Tier."' })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the loyalty card.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        accountIdLabel: z
          .string()
          .meta({
            description:
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        accountNameLabel: z
          .string()
          .meta({
            description:
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        discoverableProgram: DiscoverableProgramSchema.meta({
          description:
            'Information about how the class may be discovered and instantiated from within the Google Pay app.',
        }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedAccountIdLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedAccountNameLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedProgramName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedRewardsTier: LocalizedStringSchema.meta({
          description:
            'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedRewardsTierLabel: LocalizedStringSchema.meta({
          description:
            'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedSecondaryRewardsTier: LocalizedStringSchema.meta({
          description: 'Translated strings for the secondary_rewards_tier.',
        }).exactOptional(),
        localizedSecondaryRewardsTierLabel: LocalizedStringSchema.meta({
          description: 'Translated strings for the secondary_rewards_tier_label.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        programLogo: ImageSchema.meta({
          description:
            'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
        }).exactOptional(),
        programName: z
          .string()
          .meta({
            description:
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        rewardsTier: z
          .string()
          .meta({
            description:
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        rewardsTierLabel: z
          .string()
          .meta({
            description:
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        secondaryRewardsTier: z
          .string()
          .meta({ description: 'The secondary rewards tier, such as "Gold" or "Platinum."' })
          .exactOptional(),
        secondaryRewardsTierLabel: z
          .string()
          .meta({ description: 'The secondary rewards tier label, such as "Rewards Tier."' })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the loyalty card.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClassResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(LoyaltyObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
          })
          .exactOptional(),
        accountName: z
          .string()
          .meta({
            description:
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: LoyaltyClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
          })
          .exactOptional(),
        linkedOfferIds: z
          .array(z.string())
          .meta({
            description:
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.meta({
          description: 'The loyalty reward points label, balance, and type.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        secondaryLoyaltyPoints: LoyaltyPointsSchema.meta({
          description:
            'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(LoyaltyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
          })
          .exactOptional(),
        accountName: z
          .string()
          .meta({
            description:
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: LoyaltyClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
          })
          .exactOptional(),
        linkedOfferIds: z
          .array(z.string())
          .meta({
            description:
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.meta({
          description: 'The loyalty reward points label, balance, and type.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        secondaryLoyaltyPoints: LoyaltyPointsSchema.meta({
          description:
            'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
          })
          .exactOptional(),
        accountName: z
          .string()
          .meta({
            description:
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: LoyaltyClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
          })
          .exactOptional(),
        linkedOfferIds: z
          .array(z.string())
          .meta({
            description:
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.meta({
          description: 'The loyalty reward points label, balance, and type.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        secondaryLoyaltyPoints: LoyaltyPointsSchema.meta({
          description:
            'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        linkedOfferObjectIds: ModifyLinkedOfferObjectsSchema.meta({
          description: 'The linked offer object ids to add or remove from the object.',
        }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(OfferClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        details: z.string().meta({ description: 'The details of the offer.' }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        finePrint: z
          .string()
          .meta({
            description:
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
          })
          .exactOptional(),
        helpUri: UriSchema.meta({
          description: 'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
        }).exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedDetails: LocalizedStringSchema.meta({
          description: 'Translated strings for the details.',
        }).exactOptional(),
        localizedFinePrint: LocalizedStringSchema.meta({
          description: 'Translated strings for the fine_print.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedProvider: LocalizedStringSchema.meta({
          description:
            'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedShortTitle: LocalizedStringSchema.meta({
          description:
            'Translated strings for the short title. Recommended maximum length is 20 characters.',
        }).exactOptional(),
        localizedTitle: LocalizedStringSchema.meta({
          description:
            'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        provider: z
          .string()
          .meta({
            description:
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        redemptionChannel: z
          .enum([
            'REDEMPTION_CHANNEL_UNSPECIFIED',
            'INSTORE',
            'instore',
            'ONLINE',
            'online',
            'BOTH',
            'both',
            'TEMPORARY_PRICE_REDUCTION',
            'temporaryPriceReduction',
          ])
          .meta({ description: 'Required. The redemption channels applicable to this offer.' })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        shortTitle: z
          .string()
          .meta({
            description:
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        titleImage: ImageSchema.meta({
          description:
            'The title image of the offer. This image is displayed in both the details and list views of the app.',
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the offer.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(OfferClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        details: z.string().meta({ description: 'The details of the offer.' }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        finePrint: z
          .string()
          .meta({
            description:
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
          })
          .exactOptional(),
        helpUri: UriSchema.meta({
          description: 'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
        }).exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedDetails: LocalizedStringSchema.meta({
          description: 'Translated strings for the details.',
        }).exactOptional(),
        localizedFinePrint: LocalizedStringSchema.meta({
          description: 'Translated strings for the fine_print.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedProvider: LocalizedStringSchema.meta({
          description:
            'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedShortTitle: LocalizedStringSchema.meta({
          description:
            'Translated strings for the short title. Recommended maximum length is 20 characters.',
        }).exactOptional(),
        localizedTitle: LocalizedStringSchema.meta({
          description:
            'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        provider: z
          .string()
          .meta({
            description:
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        redemptionChannel: z
          .enum([
            'REDEMPTION_CHANNEL_UNSPECIFIED',
            'INSTORE',
            'instore',
            'ONLINE',
            'online',
            'BOTH',
            'both',
            'TEMPORARY_PRICE_REDUCTION',
            'temporaryPriceReduction',
          ])
          .meta({ description: 'Required. The redemption channels applicable to this offer.' })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        shortTitle: z
          .string()
          .meta({
            description:
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        titleImage: ImageSchema.meta({
          description:
            'The title image of the offer. This image is displayed in both the details and list views of the app.',
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the offer.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        details: z.string().meta({ description: 'The details of the offer.' }).exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        finePrint: z
          .string()
          .meta({
            description:
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
          })
          .exactOptional(),
        helpUri: UriSchema.meta({
          description: 'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
        }).exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedDetails: LocalizedStringSchema.meta({
          description: 'Translated strings for the details.',
        }).exactOptional(),
        localizedFinePrint: LocalizedStringSchema.meta({
          description: 'Translated strings for the fine_print.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedProvider: LocalizedStringSchema.meta({
          description:
            'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        localizedShortTitle: LocalizedStringSchema.meta({
          description:
            'Translated strings for the short title. Recommended maximum length is 20 characters.',
        }).exactOptional(),
        localizedTitle: LocalizedStringSchema.meta({
          description:
            'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        provider: z
          .string()
          .meta({
            description:
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        redemptionChannel: z
          .enum([
            'REDEMPTION_CHANNEL_UNSPECIFIED',
            'INSTORE',
            'instore',
            'ONLINE',
            'online',
            'BOTH',
            'both',
            'TEMPORARY_PRICE_REDUCTION',
            'temporaryPriceReduction',
          ])
          .meta({ description: 'Required. The redemption channels applicable to this offer.' })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        shortTitle: z
          .string()
          .meta({
            description:
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        titleImage: ImageSchema.meta({
          description:
            'The title image of the offer. This image is displayed in both the details and list views of the app.',
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the offer.' })
          .exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClassResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(OfferClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(OfferObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: OfferClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(OfferObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: OfferClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: OfferClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObjectResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(OfferObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        issuerId: z
          .string()
          .meta({ description: 'ID of the issuer the list of permissions refer to.' })
          .exactOptional(),
        permissions: z
          .array(PermissionSchema)
          .meta({ description: 'The complete list of permissions for the issuer account.' })
          .exactOptional(),
      }),
    )
    .output(PermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentUploadPrivateData: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z
          .string()
          .meta({ description: 'The ID of the issuer sending the data.' })
          .exactOptional(),
        text: PrivateTextSchema.meta({
          description: 'Private text data of the user.',
        }).exactOptional(),
        uri: PrivateUriSchema.meta({ description: 'Private URIs of the user.' }).exactOptional(),
      }),
    )
    .output(UploadPrivateDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string(),
      }),
    )
    .output(UploadPrivateImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1SmartTap: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
          })
          .exactOptional(),
        infos: z
          .array(IssuerToUserInfoSchema)
          .meta({ description: 'Communication from merchant to user.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
          })
          .exactOptional(),
        merchantId: z
          .string()
          .meta({
            description: 'Smart Tap merchant ID of who engaged in the Smart Tap interaction.',
          })
          .exactOptional(),
      }),
    )
    .output(SmartTapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(TransitClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClass: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationOptions: ActivationOptionsSchema.meta({
          description: 'Activation options for an activatable ticket.',
        }).exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customCarriageLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
        }).exactOptional(),
        customCoachLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
        }).exactOptional(),
        customConcessionCategoryLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
        }).exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
        }).exactOptional(),
        customDiscountMessageLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
        }).exactOptional(),
        customFareClassLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
        }).exactOptional(),
        customFareNameLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
        }).exactOptional(),
        customOtherRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
        }).exactOptional(),
        customPlatformLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
        }).exactOptional(),
        customPurchaseFaceValueLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
        }).exactOptional(),
        customPurchasePriceLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
        }).exactOptional(),
        customPurchaseReceiptNumberLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
        }).exactOptional(),
        customRouteRestrictionsDetailsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
        }).exactOptional(),
        customRouteRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
        }).exactOptional(),
        customSeatLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
        }).exactOptional(),
        customTicketNumberLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
        }).exactOptional(),
        customTimeRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
        }).exactOptional(),
        customTransitTerminusNameLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
        }).exactOptional(),
        customZoneLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
        }).exactOptional(),
        enableSingleLegItinerary: z
          .boolean()
          .meta({
            description:
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
          })
          .exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        languageOverride: z
          .string()
          .meta({
            description:
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.meta({
          description:
            'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        transitOperatorName: LocalizedStringSchema.meta({
          description: 'The name of the transit operator.',
        }).exactOptional(),
        transitType: z
          .enum([
            'TRANSIT_TYPE_UNSPECIFIED',
            'BUS',
            'bus',
            'RAIL',
            'rail',
            'TRAM',
            'tram',
            'FERRY',
            'ferry',
            'OTHER',
            'other',
          ])
          .meta({
            description: 'Required. The type of transit this class represents, such as "bus".',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the transit ticket.' })
          .exactOptional(),
        watermark: ImageSchema.meta({
          description: "Watermark image to display on the user's device.",
        }).exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(TransitClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        activationOptions: ActivationOptionsSchema.meta({
          description: 'Activation options for an activatable ticket.',
        }).exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customCarriageLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
        }).exactOptional(),
        customCoachLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
        }).exactOptional(),
        customConcessionCategoryLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
        }).exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
        }).exactOptional(),
        customDiscountMessageLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
        }).exactOptional(),
        customFareClassLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
        }).exactOptional(),
        customFareNameLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
        }).exactOptional(),
        customOtherRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
        }).exactOptional(),
        customPlatformLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
        }).exactOptional(),
        customPurchaseFaceValueLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
        }).exactOptional(),
        customPurchasePriceLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
        }).exactOptional(),
        customPurchaseReceiptNumberLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
        }).exactOptional(),
        customRouteRestrictionsDetailsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
        }).exactOptional(),
        customRouteRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
        }).exactOptional(),
        customSeatLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
        }).exactOptional(),
        customTicketNumberLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
        }).exactOptional(),
        customTimeRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
        }).exactOptional(),
        customTransitTerminusNameLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
        }).exactOptional(),
        customZoneLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
        }).exactOptional(),
        enableSingleLegItinerary: z
          .boolean()
          .meta({
            description:
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
          })
          .exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        languageOverride: z
          .string()
          .meta({
            description:
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.meta({
          description:
            'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        transitOperatorName: LocalizedStringSchema.meta({
          description: 'The name of the transit operator.',
        }).exactOptional(),
        transitType: z
          .enum([
            'TRANSIT_TYPE_UNSPECIFIED',
            'BUS',
            'bus',
            'RAIL',
            'rail',
            'TRAM',
            'tram',
            'FERRY',
            'ferry',
            'OTHER',
            'other',
          ])
          .meta({
            description: 'Required. The type of transit this class represents, such as "bus".',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the transit ticket.' })
          .exactOptional(),
        watermark: ImageSchema.meta({
          description: "Watermark image to display on the user's device.",
        }).exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        activationOptions: ActivationOptionsSchema.meta({
          description: 'Activation options for an activatable ticket.',
        }).exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.meta({
          description:
            'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        }).exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.meta({
          description:
            'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        }).exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customCarriageLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
        }).exactOptional(),
        customCoachLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
        }).exactOptional(),
        customConcessionCategoryLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
        }).exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
        }).exactOptional(),
        customDiscountMessageLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
        }).exactOptional(),
        customFareClassLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
        }).exactOptional(),
        customFareNameLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
        }).exactOptional(),
        customOtherRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
        }).exactOptional(),
        customPlatformLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
        }).exactOptional(),
        customPurchaseFaceValueLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
        }).exactOptional(),
        customPurchasePriceLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
        }).exactOptional(),
        customPurchaseReceiptNumberLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
        }).exactOptional(),
        customRouteRestrictionsDetailsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
        }).exactOptional(),
        customRouteRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
        }).exactOptional(),
        customSeatLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
        }).exactOptional(),
        customTicketNumberLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
        }).exactOptional(),
        customTimeRestrictionsLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
        }).exactOptional(),
        customTransitTerminusNameLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
        }).exactOptional(),
        customZoneLabel: LocalizedStringSchema.meta({
          description:
            'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
        }).exactOptional(),
        enableSingleLegItinerary: z
          .boolean()
          .meta({
            description:
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
          })
          .exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.meta({
          description:
            "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        issuerName: z
          .string()
          .meta({
            description:
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
          })
          .exactOptional(),
        languageOverride: z
          .string()
          .meta({
            description:
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the object, both will be displayed.',
        }).exactOptional(),
        localizedIssuerName: LocalizedStringSchema.meta({
          description:
            'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.meta({
          description:
            'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
        }).exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        multipleDevicesAndHoldersAllowedStatus: z
          .enum([
            'STATUS_UNSPECIFIED',
            'MULTIPLE_HOLDERS',
            'multipleHolders',
            'ONE_USER_ALL_DEVICES',
            'oneUserAllDevices',
            'ONE_USER_ONE_DEVICE',
            'oneUserOneDevice',
          ])
          .meta({
            description:
              'Identifies whether multiple users and devices will save the same object referencing this class.',
          })
          .exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.meta({
          description:
            'The review comments set by the platform when a class is marked `approved` or `rejected`.',
        }).exactOptional(),
        reviewStatus: z
          .enum([
            'REVIEW_STATUS_UNSPECIFIED',
            'UNDER_REVIEW',
            'underReview',
            'APPROVED',
            'approved',
            'REJECTED',
            'rejected',
            'DRAFT',
            'draft',
          ])
          .meta({
            description:
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
          })
          .exactOptional(),
        securityAnimation: SecurityAnimationSchema.meta({
          description:
            'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        }).exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        transitOperatorName: LocalizedStringSchema.meta({
          description: 'The name of the transit operator.',
        }).exactOptional(),
        transitType: z
          .enum([
            'TRANSIT_TYPE_UNSPECIFIED',
            'BUS',
            'bus',
            'RAIL',
            'rail',
            'TRAM',
            'tram',
            'FERRY',
            'ferry',
            'OTHER',
            'other',
          ])
          .meta({
            description: 'Required. The type of transit this class represents, such as "bus".',
          })
          .exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the transit ticket.' })
          .exactOptional(),
        watermark: ImageSchema.meta({
          description: "Watermark image to display on the user's device.",
        }).exactOptional(),
        wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClassResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(TransitClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(TransitObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationStatus: ActivationStatusSchema.meta({
          description:
            'The activation status for the object. Required if the class has `activationOptions` set.',
        }).exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: TransitClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        concessionCategory: z
          .enum([
            'CONCESSION_CATEGORY_UNSPECIFIED',
            'ADULT',
            'adult',
            'CHILD',
            'child',
            'SENIOR',
            'senior',
          ])
          .meta({ description: 'The concession category for the ticket.' })
          .exactOptional(),
        customConcessionCategory: LocalizedStringSchema.meta({
          description:
            'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
        }).exactOptional(),
        customTicketStatus: LocalizedStringSchema.meta({
          description:
            'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
        }).exactOptional(),
        deviceContext: DeviceContextSchema.meta({
          description: 'Device context associated with the object.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        passengerNames: z
          .string()
          .meta({
            description:
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
          })
          .exactOptional(),
        passengerType: z
          .enum([
            'PASSENGER_TYPE_UNSPECIFIED',
            'SINGLE_PASSENGER',
            'singlePassenger',
            'MULTIPLE_PASSENGERS',
            'multiplePassengers',
          ])
          .meta({ description: 'The number of passengers.' })
          .exactOptional(),
        purchaseDetails: PurchaseDetailsSchema.meta({
          description: 'Purchase details for this ticket.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        ticketLeg: TicketLegSchema.meta({
          description:
            'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
        }).exactOptional(),
        ticketLegs: z
          .array(TicketLegSchema)
          .meta({
            description:
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
          })
          .exactOptional(),
        ticketNumber: z
          .string()
          .meta({
            description:
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
          })
          .exactOptional(),
        ticketRestrictions: TicketRestrictionsSchema.meta({
          description:
            'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
        }).exactOptional(),
        ticketStatus: z
          .enum([
            'TICKET_STATUS_UNSPECIFIED',
            'USED',
            'used',
            'REFUNDED',
            'refunded',
            'EXCHANGED',
            'exchanged',
          ])
          .meta({
            description:
              'The status of the ticket. For states which affect display, use the `state` field instead.',
          })
          .exactOptional(),
        tripId: z
          .string()
          .meta({
            description:
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
          })
          .exactOptional(),
        tripType: z
          .enum(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay'])
          .meta({
            description:
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
      }),
    )
    .output(TransitObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        activationStatus: ActivationStatusSchema.meta({
          description:
            'The activation status for the object. Required if the class has `activationOptions` set.',
        }).exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: TransitClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        concessionCategory: z
          .enum([
            'CONCESSION_CATEGORY_UNSPECIFIED',
            'ADULT',
            'adult',
            'CHILD',
            'child',
            'SENIOR',
            'senior',
          ])
          .meta({ description: 'The concession category for the ticket.' })
          .exactOptional(),
        customConcessionCategory: LocalizedStringSchema.meta({
          description:
            'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
        }).exactOptional(),
        customTicketStatus: LocalizedStringSchema.meta({
          description:
            'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
        }).exactOptional(),
        deviceContext: DeviceContextSchema.meta({
          description: 'Device context associated with the object.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        passengerNames: z
          .string()
          .meta({
            description:
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
          })
          .exactOptional(),
        passengerType: z
          .enum([
            'PASSENGER_TYPE_UNSPECIFIED',
            'SINGLE_PASSENGER',
            'singlePassenger',
            'MULTIPLE_PASSENGERS',
            'multiplePassengers',
          ])
          .meta({ description: 'The number of passengers.' })
          .exactOptional(),
        purchaseDetails: PurchaseDetailsSchema.meta({
          description: 'Purchase details for this ticket.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        ticketLeg: TicketLegSchema.meta({
          description:
            'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
        }).exactOptional(),
        ticketLegs: z
          .array(TicketLegSchema)
          .meta({
            description:
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
          })
          .exactOptional(),
        ticketNumber: z
          .string()
          .meta({
            description:
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
          })
          .exactOptional(),
        ticketRestrictions: TicketRestrictionsSchema.meta({
          description:
            'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
        }).exactOptional(),
        ticketStatus: z
          .enum([
            'TICKET_STATUS_UNSPECIFIED',
            'USED',
            'used',
            'REFUNDED',
            'refunded',
            'EXCHANGED',
            'exchanged',
          ])
          .meta({
            description:
              'The status of the ticket. For states which affect display, use the `state` field instead.',
          })
          .exactOptional(),
        tripId: z
          .string()
          .meta({
            description:
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
          })
          .exactOptional(),
        tripType: z
          .enum(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay'])
          .meta({
            description:
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        activationStatus: ActivationStatusSchema.meta({
          description:
            'The activation status for the object. Required if the class has `activationOptions` set.',
        }).exactOptional(),
        appLinkData: AppLinkDataSchema.meta({
          description: 'Optional information about the partner app link.',
        }).exactOptional(),
        barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: TransitClassSchema.meta({
          description:
            'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
        }).exactOptional(),
        concessionCategory: z
          .enum([
            'CONCESSION_CATEGORY_UNSPECIFIED',
            'ADULT',
            'adult',
            'CHILD',
            'child',
            'SENIOR',
            'senior',
          ])
          .meta({ description: 'The concession category for the ticket.' })
          .exactOptional(),
        customConcessionCategory: LocalizedStringSchema.meta({
          description:
            'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
        }).exactOptional(),
        customTicketStatus: LocalizedStringSchema.meta({
          description:
            'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
        }).exactOptional(),
        deviceContext: DeviceContextSchema.meta({
          description: 'Device context associated with the object.',
        }).exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.meta({
          description: 'Information that controls how passes are grouped together.',
        }).exactOptional(),
        hasLinkedDevice: z
          .boolean()
          .meta({
            description:
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
          })
          .exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        heroImage: ImageSchema.meta({
          description:
            'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
        }).exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
          })
          .exactOptional(),
        imageModulesData: z
          .array(ImageModuleDataSchema)
          .meta({
            description:
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
          })
          .exactOptional(),
        infoModuleData: InfoModuleDataSchema.meta({
          description: 'Deprecated. Use textModulesData instead.',
        }).exactOptional(),
        linksModuleData: LinksModuleDataSchema.meta({
          description:
            'Links module data. If links module data is also defined on the class, both will be displayed.',
        }).exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.meta({
          description: 'Pass constraints for the object.',
        }).exactOptional(),
        passengerNames: z
          .string()
          .meta({
            description:
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
          })
          .exactOptional(),
        passengerType: z
          .enum([
            'PASSENGER_TYPE_UNSPECIFIED',
            'SINGLE_PASSENGER',
            'singlePassenger',
            'MULTIPLE_PASSENGERS',
            'multiplePassengers',
          ])
          .meta({ description: 'The number of passengers.' })
          .exactOptional(),
        purchaseDetails: PurchaseDetailsSchema.meta({
          description: 'Purchase details for this ticket.',
        }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.meta({
          description: 'The rotating barcode type and value.',
        }).exactOptional(),
        smartTapRedemptionValue: z
          .string()
          .meta({
            description:
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'ACTIVE',
            'active',
            'COMPLETED',
            'completed',
            'EXPIRED',
            'expired',
            'INACTIVE',
            'inactive',
          ])
          .meta({
            description:
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
          })
          .exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        ticketLeg: TicketLegSchema.meta({
          description:
            'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
        }).exactOptional(),
        ticketLegs: z
          .array(TicketLegSchema)
          .meta({
            description:
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
          })
          .exactOptional(),
        ticketNumber: z
          .string()
          .meta({
            description:
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
          })
          .exactOptional(),
        ticketRestrictions: TicketRestrictionsSchema.meta({
          description:
            'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
        }).exactOptional(),
        ticketStatus: z
          .enum([
            'TICKET_STATUS_UNSPECIFIED',
            'USED',
            'used',
            'REFUNDED',
            'refunded',
            'EXCHANGED',
            'exchanged',
          ])
          .meta({
            description:
              'The status of the ticket. For states which affect display, use the `state` field instead.',
          })
          .exactOptional(),
        tripId: z
          .string()
          .meta({
            description:
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
          })
          .exactOptional(),
        tripType: z
          .enum(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay'])
          .meta({
            description:
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.meta({
          description:
            "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
        }).exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObjectResourceIdAddMessage: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceId: z.string(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(TransitObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
