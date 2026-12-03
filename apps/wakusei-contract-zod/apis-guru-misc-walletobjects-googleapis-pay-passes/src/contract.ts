import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getWalletobjectsV1EventTicketClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/eventTicketClass',
      tags: ['eventticketclass'],
      description: 'Returns a list of all event ticket classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(EventTicketClassListResponseSchema),
  postWalletobjectsV1EventTicketClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/eventTicketClass',
      tags: ['eventticketclass'],
      description: 'Inserts an event ticket class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        customConfirmationCodeLabel: LocalizedStringSchema.exactOptional(),
        customGateLabel: LocalizedStringSchema.exactOptional(),
        customRowLabel: LocalizedStringSchema.exactOptional(),
        customSeatLabel: LocalizedStringSchema.exactOptional(),
        customSectionLabel: LocalizedStringSchema.exactOptional(),
        dateTime: EventDateTimeSchema.exactOptional(),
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
        eventName: LocalizedStringSchema.exactOptional(),
        finePrint: LocalizedStringSchema.exactOptional(),
        gateLabel: z
          .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
          .meta({
            description:
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
          })
          .exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        venue: EventVenueSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the event ticket.' })
          .exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(EventTicketClassSchema),
  getWalletobjectsV1EventTicketClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/eventTicketClass/{resourceId}',
      tags: ['eventticketclass'],
      description: 'Returns the event ticket class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EventTicketClassSchema),
  putWalletobjectsV1EventTicketClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/eventTicketClass/{resourceId}',
      tags: ['eventticketclass'],
      description: 'Updates the event ticket class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        customConfirmationCodeLabel: LocalizedStringSchema.exactOptional(),
        customGateLabel: LocalizedStringSchema.exactOptional(),
        customRowLabel: LocalizedStringSchema.exactOptional(),
        customSeatLabel: LocalizedStringSchema.exactOptional(),
        customSectionLabel: LocalizedStringSchema.exactOptional(),
        dateTime: EventDateTimeSchema.exactOptional(),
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
        eventName: LocalizedStringSchema.exactOptional(),
        finePrint: LocalizedStringSchema.exactOptional(),
        gateLabel: z
          .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
          .meta({
            description:
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
          })
          .exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        venue: EventVenueSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the event ticket.' })
          .exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(EventTicketClassSchema),
  patchWalletobjectsV1EventTicketClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/eventTicketClass/{resourceId}',
      tags: ['eventticketclass'],
      description:
        'Updates the event ticket class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        customConfirmationCodeLabel: LocalizedStringSchema.exactOptional(),
        customGateLabel: LocalizedStringSchema.exactOptional(),
        customRowLabel: LocalizedStringSchema.exactOptional(),
        customSeatLabel: LocalizedStringSchema.exactOptional(),
        customSectionLabel: LocalizedStringSchema.exactOptional(),
        dateTime: EventDateTimeSchema.exactOptional(),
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
        eventName: LocalizedStringSchema.exactOptional(),
        finePrint: LocalizedStringSchema.exactOptional(),
        gateLabel: z
          .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
          .meta({
            description:
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
          })
          .exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        venue: EventVenueSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the event ticket.' })
          .exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(EventTicketClassSchema),
  postWalletobjectsV1EventTicketClassResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/eventTicketClass/{resourceId}/addMessage',
      tags: ['eventticketclass'],
      description: 'Adds a message to the event ticket class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(EventTicketClassAddMessageResponseSchema),
  getWalletobjectsV1EventTicketObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/eventTicketObject',
      tags: ['eventticketobject'],
      description: 'Returns a list of all event ticket objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(EventTicketObjectListResponseSchema),
  postWalletobjectsV1EventTicketObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/eventTicketObject',
      tags: ['eventticketobject'],
      description: 'Inserts an event ticket object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: EventTicketClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        faceValue: MoneySchema.exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        reservationInfo: EventReservationInfoSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        seatInfo: EventSeatSchema.exactOptional(),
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
        ticketType: LocalizedStringSchema.exactOptional(),
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema),
  getWalletobjectsV1EventTicketObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/eventTicketObject/{resourceId}',
      tags: ['eventticketobject'],
      description: 'Returns the event ticket object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema),
  putWalletobjectsV1EventTicketObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/eventTicketObject/{resourceId}',
      tags: ['eventticketobject'],
      description: 'Updates the event ticket object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: EventTicketClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        faceValue: MoneySchema.exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        reservationInfo: EventReservationInfoSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        seatInfo: EventSeatSchema.exactOptional(),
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
        ticketType: LocalizedStringSchema.exactOptional(),
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema),
  patchWalletobjectsV1EventTicketObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/eventTicketObject/{resourceId}',
      tags: ['eventticketobject'],
      description:
        'Updates the event ticket object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: EventTicketClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        faceValue: MoneySchema.exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        reservationInfo: EventReservationInfoSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        seatInfo: EventSeatSchema.exactOptional(),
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
        ticketType: LocalizedStringSchema.exactOptional(),
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema),
  postWalletobjectsV1EventTicketObjectResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/eventTicketObject/{resourceId}/addMessage',
      tags: ['eventticketobject'],
      description: 'Adds a message to the event ticket object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(EventTicketObjectAddMessageResponseSchema),
  postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/eventTicketObject/{resourceId}/modifyLinkedOfferObjects',
      tags: ['eventticketobject'],
      description: 'Modifies linked offer objects for the event ticket object with the given ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        linkedOfferObjectIds: ModifyLinkedOfferObjectsSchema.exactOptional(),
      }),
    )
    .output(EventTicketObjectSchema),
  getWalletobjectsV1FlightClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/flightClass',
      tags: ['flightclass'],
      description: 'Returns a list of all flight classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(FlightClassListResponseSchema),
  postWalletobjectsV1FlightClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/flightClass',
      tags: ['flightclass'],
      description: 'Inserts an flight class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        destination: AirportInfoSchema.exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        flightHeader: FlightHeaderSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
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
        origin: AirportInfoSchema.exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(FlightClassSchema),
  getWalletobjectsV1FlightClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/flightClass/{resourceId}',
      tags: ['flightclass'],
      description: 'Returns the flight class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FlightClassSchema),
  putWalletobjectsV1FlightClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/flightClass/{resourceId}',
      tags: ['flightclass'],
      description: 'Updates the flight class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        destination: AirportInfoSchema.exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        flightHeader: FlightHeaderSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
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
        origin: AirportInfoSchema.exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(FlightClassSchema),
  patchWalletobjectsV1FlightClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/flightClass/{resourceId}',
      tags: ['flightclass'],
      description:
        'Updates the flight class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        destination: AirportInfoSchema.exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        flightHeader: FlightHeaderSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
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
        origin: AirportInfoSchema.exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(FlightClassSchema),
  postWalletobjectsV1FlightClassResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/flightClass/{resourceId}/addMessage',
      tags: ['flightclass'],
      description: 'Adds a message to the flight class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(FlightClassAddMessageResponseSchema),
  getWalletobjectsV1FlightObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/flightObject',
      tags: ['flightobject'],
      description: 'Returns a list of all flight objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(FlightObjectListResponseSchema),
  postWalletobjectsV1FlightObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/flightObject',
      tags: ['flightobject'],
      description: 'Inserts an flight object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: FlightClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        passengerName: z
          .string()
          .meta({
            description:
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
          })
          .exactOptional(),
        reservationInfo: ReservationInfoSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        securityProgramLogo: ImageSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(FlightObjectSchema),
  getWalletobjectsV1FlightObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/flightObject/{resourceId}',
      tags: ['flightobject'],
      description: 'Returns the flight object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FlightObjectSchema),
  putWalletobjectsV1FlightObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/flightObject/{resourceId}',
      tags: ['flightobject'],
      description: 'Updates the flight object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: FlightClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        passengerName: z
          .string()
          .meta({
            description:
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
          })
          .exactOptional(),
        reservationInfo: ReservationInfoSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        securityProgramLogo: ImageSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(FlightObjectSchema),
  patchWalletobjectsV1FlightObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/flightObject/{resourceId}',
      tags: ['flightobject'],
      description:
        'Updates the flight object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: FlightClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        passengerName: z
          .string()
          .meta({
            description:
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
          })
          .exactOptional(),
        reservationInfo: ReservationInfoSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        securityProgramLogo: ImageSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(FlightObjectSchema),
  postWalletobjectsV1FlightObjectResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/flightObject/{resourceId}/addMessage',
      tags: ['flightobject'],
      description: 'Adds a message to the flight object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(FlightObjectAddMessageResponseSchema),
  getWalletobjectsV1GenericClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/genericClass',
      tags: ['genericclass'],
      description: 'Returns a list of all generic classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GenericClassListResponseSchema),
  postWalletobjectsV1GenericClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/genericClass',
      tags: ['genericclass'],
      description: 'Inserts a generic class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
    .output(GenericClassSchema),
  getWalletobjectsV1GenericClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/genericClass/{resourceId}',
      tags: ['genericclass'],
      description: 'Returns the generic class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GenericClassSchema),
  putWalletobjectsV1GenericClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/genericClass/{resourceId}',
      tags: ['genericclass'],
      description: 'Updates the Generic class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
    .output(GenericClassSchema),
  patchWalletobjectsV1GenericClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/genericClass/{resourceId}',
      tags: ['genericclass'],
      description:
        'Updates the generic class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
    .output(GenericClassSchema),
  getWalletobjectsV1GenericObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/genericObject',
      tags: ['genericobject'],
      description: 'Returns a list of all generic objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GenericObjectListResponseSchema),
  postWalletobjectsV1GenericObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/genericObject',
      tags: ['genericobject'],
      description: 'Inserts a generic object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        cardTitle: LocalizedStringSchema.exactOptional(),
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
        groupingInfo: GroupingInfoSchema.exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        header: LocalizedStringSchema.exactOptional(),
        heroImage: ImageSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        logo: ImageSchema.exactOptional(),
        notifications: NotificationsSchema.exactOptional(),
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        subheader: LocalizedStringSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.exactOptional(),
      }),
    )
    .output(GenericObjectSchema),
  getWalletobjectsV1GenericObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/genericObject/{resourceId}',
      tags: ['genericobject'],
      description: 'Returns the generic object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GenericObjectSchema),
  putWalletobjectsV1GenericObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/genericObject/{resourceId}',
      tags: ['genericobject'],
      description: 'Updates the generic object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        cardTitle: LocalizedStringSchema.exactOptional(),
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
        groupingInfo: GroupingInfoSchema.exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        header: LocalizedStringSchema.exactOptional(),
        heroImage: ImageSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        logo: ImageSchema.exactOptional(),
        notifications: NotificationsSchema.exactOptional(),
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        subheader: LocalizedStringSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.exactOptional(),
      }),
    )
    .output(GenericObjectSchema),
  patchWalletobjectsV1GenericObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/genericObject/{resourceId}',
      tags: ['genericobject'],
      description:
        'Updates the generic object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        cardTitle: LocalizedStringSchema.exactOptional(),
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
        groupingInfo: GroupingInfoSchema.exactOptional(),
        hasUsers: z
          .boolean()
          .meta({
            description: 'Indicates if the object has users. This field is set by the platform.',
          })
          .exactOptional(),
        header: LocalizedStringSchema.exactOptional(),
        heroImage: ImageSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        logo: ImageSchema.exactOptional(),
        notifications: NotificationsSchema.exactOptional(),
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        subheader: LocalizedStringSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
          })
          .exactOptional(),
        validTimeInterval: TimeIntervalSchema.exactOptional(),
      }),
    )
    .output(GenericObjectSchema),
  getWalletobjectsV1GiftCardClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/giftCardClass',
      tags: ['giftcardclass'],
      description: 'Returns a list of all gift card classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GiftCardClassListResponseSchema),
  postWalletobjectsV1GiftCardClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/giftCardClass',
      tags: ['giftcardclass'],
      description: 'Inserts an gift card class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        cardNumberLabel: z
          .string()
          .meta({ description: 'The label to display for the card number, such as "Card Number".' })
          .exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedCardNumberLabel: LocalizedStringSchema.exactOptional(),
        localizedEventNumberLabel: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedMerchantName: LocalizedStringSchema.exactOptional(),
        localizedPinLabel: LocalizedStringSchema.exactOptional(),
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
        programLogo: ImageSchema.exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(GiftCardClassSchema),
  getWalletobjectsV1GiftCardClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/giftCardClass/{resourceId}',
      tags: ['giftcardclass'],
      description: 'Returns the gift card class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GiftCardClassSchema),
  putWalletobjectsV1GiftCardClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/giftCardClass/{resourceId}',
      tags: ['giftcardclass'],
      description: 'Updates the gift card class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        cardNumberLabel: z
          .string()
          .meta({ description: 'The label to display for the card number, such as "Card Number".' })
          .exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedCardNumberLabel: LocalizedStringSchema.exactOptional(),
        localizedEventNumberLabel: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedMerchantName: LocalizedStringSchema.exactOptional(),
        localizedPinLabel: LocalizedStringSchema.exactOptional(),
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
        programLogo: ImageSchema.exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(GiftCardClassSchema),
  patchWalletobjectsV1GiftCardClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/giftCardClass/{resourceId}',
      tags: ['giftcardclass'],
      description:
        'Updates the gift card class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        cardNumberLabel: z
          .string()
          .meta({ description: 'The label to display for the card number, such as "Card Number".' })
          .exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedCardNumberLabel: LocalizedStringSchema.exactOptional(),
        localizedEventNumberLabel: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedMerchantName: LocalizedStringSchema.exactOptional(),
        localizedPinLabel: LocalizedStringSchema.exactOptional(),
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
        programLogo: ImageSchema.exactOptional(),
        redemptionIssuers: z
          .array(z.string())
          .meta({
            description:
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(GiftCardClassSchema),
  postWalletobjectsV1GiftCardClassResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/giftCardClass/{resourceId}/addMessage',
      tags: ['giftcardclass'],
      description: 'Adds a message to the gift card class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(GiftCardClassAddMessageResponseSchema),
  getWalletobjectsV1GiftCardObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/giftCardObject',
      tags: ['giftcardobject'],
      description: 'Returns a list of all gift card objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(GiftCardObjectListResponseSchema),
  postWalletobjectsV1GiftCardObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/giftCardObject',
      tags: ['giftcardobject'],
      description: 'Inserts an gift card object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        balance: MoneySchema.exactOptional(),
        balanceUpdateTime: DateTimeSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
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
        classReference: GiftCardClassSchema.exactOptional(),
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
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema),
  getWalletobjectsV1GiftCardObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/giftCardObject/{resourceId}',
      tags: ['giftcardobject'],
      description: 'Returns the gift card object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema),
  putWalletobjectsV1GiftCardObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/giftCardObject/{resourceId}',
      tags: ['giftcardobject'],
      description: 'Updates the gift card object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        balance: MoneySchema.exactOptional(),
        balanceUpdateTime: DateTimeSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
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
        classReference: GiftCardClassSchema.exactOptional(),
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
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema),
  patchWalletobjectsV1GiftCardObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/giftCardObject/{resourceId}',
      tags: ['giftcardobject'],
      description:
        'Updates the gift card object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        balance: MoneySchema.exactOptional(),
        balanceUpdateTime: DateTimeSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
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
        classReference: GiftCardClassSchema.exactOptional(),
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
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(GiftCardObjectSchema),
  postWalletobjectsV1GiftCardObjectResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/giftCardObject/{resourceId}/addMessage',
      tags: ['giftcardobject'],
      description: 'Adds a message to the gift card object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(GiftCardObjectAddMessageResponseSchema),
  getWalletobjectsV1Issuer: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/issuer',
      tags: ['issuer'],
      description: 'Returns a list of all issuers shared to the caller.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(IssuerListResponseSchema),
  postWalletobjectsV1Issuer: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/issuer',
      tags: ['issuer'],
      description: 'Inserts an issuer with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contactInfo: IssuerContactInfoSchema.exactOptional(),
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
        smartTapMerchantData: SmartTapMerchantDataSchema.exactOptional(),
      }),
    )
    .output(IssuerSchema),
  getWalletobjectsV1IssuerResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/issuer/{resourceId}',
      tags: ['issuer'],
      description: 'Returns the issuer with the given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(IssuerSchema),
  putWalletobjectsV1IssuerResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/issuer/{resourceId}',
      tags: ['issuer'],
      description: 'Updates the issuer referenced by the given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contactInfo: IssuerContactInfoSchema.exactOptional(),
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
        smartTapMerchantData: SmartTapMerchantDataSchema.exactOptional(),
      }),
    )
    .output(IssuerSchema),
  patchWalletobjectsV1IssuerResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/issuer/{resourceId}',
      tags: ['issuer'],
      description:
        'Updates the issuer referenced by the given issuer ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contactInfo: IssuerContactInfoSchema.exactOptional(),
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
        smartTapMerchantData: SmartTapMerchantDataSchema.exactOptional(),
      }),
    )
    .output(IssuerSchema),
  postWalletobjectsV1Jwt: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/jwt',
      tags: ['jwt'],
      description: 'Inserts the resources in the JWT.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
    .output(JwtInsertResponseSchema),
  getWalletobjectsV1LoyaltyClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/loyaltyClass',
      tags: ['loyaltyclass'],
      description: 'Returns a list of all loyalty classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(LoyaltyClassListResponseSchema),
  postWalletobjectsV1LoyaltyClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/loyaltyClass',
      tags: ['loyaltyclass'],
      description: 'Inserts an loyalty class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        discoverableProgram: DiscoverableProgramSchema.exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedAccountIdLabel: LocalizedStringSchema.exactOptional(),
        localizedAccountNameLabel: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedProgramName: LocalizedStringSchema.exactOptional(),
        localizedRewardsTier: LocalizedStringSchema.exactOptional(),
        localizedRewardsTierLabel: LocalizedStringSchema.exactOptional(),
        localizedSecondaryRewardsTier: LocalizedStringSchema.exactOptional(),
        localizedSecondaryRewardsTierLabel: LocalizedStringSchema.exactOptional(),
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
        programLogo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema),
  getWalletobjectsV1LoyaltyClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/loyaltyClass/{resourceId}',
      tags: ['loyaltyclass'],
      description: 'Returns the loyalty class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema),
  putWalletobjectsV1LoyaltyClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/loyaltyClass/{resourceId}',
      tags: ['loyaltyclass'],
      description: 'Updates the loyalty class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        discoverableProgram: DiscoverableProgramSchema.exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedAccountIdLabel: LocalizedStringSchema.exactOptional(),
        localizedAccountNameLabel: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedProgramName: LocalizedStringSchema.exactOptional(),
        localizedRewardsTier: LocalizedStringSchema.exactOptional(),
        localizedRewardsTierLabel: LocalizedStringSchema.exactOptional(),
        localizedSecondaryRewardsTier: LocalizedStringSchema.exactOptional(),
        localizedSecondaryRewardsTierLabel: LocalizedStringSchema.exactOptional(),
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
        programLogo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema),
  patchWalletobjectsV1LoyaltyClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/loyaltyClass/{resourceId}',
      tags: ['loyaltyclass'],
      description:
        'Updates the loyalty class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        discoverableProgram: DiscoverableProgramSchema.exactOptional(),
        enableSmartTap: z
          .boolean()
          .meta({
            description:
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
          })
          .exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedAccountIdLabel: LocalizedStringSchema.exactOptional(),
        localizedAccountNameLabel: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedProgramName: LocalizedStringSchema.exactOptional(),
        localizedRewardsTier: LocalizedStringSchema.exactOptional(),
        localizedRewardsTierLabel: LocalizedStringSchema.exactOptional(),
        localizedSecondaryRewardsTier: LocalizedStringSchema.exactOptional(),
        localizedSecondaryRewardsTierLabel: LocalizedStringSchema.exactOptional(),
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
        programLogo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyClassSchema),
  postWalletobjectsV1LoyaltyClassResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/loyaltyClass/{resourceId}/addMessage',
      tags: ['loyaltyclass'],
      description: 'Adds a message to the loyalty class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyClassAddMessageResponseSchema),
  getWalletobjectsV1LoyaltyObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/loyaltyObject',
      tags: ['loyaltyobject'],
      description: 'Returns a list of all loyalty objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(LoyaltyObjectListResponseSchema),
  postWalletobjectsV1LoyaltyObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/loyaltyObject',
      tags: ['loyaltyobject'],
      description: 'Inserts an loyalty object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: LoyaltyClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        secondaryLoyaltyPoints: LoyaltyPointsSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema),
  getWalletobjectsV1LoyaltyObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/loyaltyObject/{resourceId}',
      tags: ['loyaltyobject'],
      description: 'Returns the loyalty object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema),
  putWalletobjectsV1LoyaltyObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/loyaltyObject/{resourceId}',
      tags: ['loyaltyobject'],
      description: 'Updates the loyalty object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: LoyaltyClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        secondaryLoyaltyPoints: LoyaltyPointsSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema),
  patchWalletobjectsV1LoyaltyObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/loyaltyObject/{resourceId}',
      tags: ['loyaltyobject'],
      description:
        'Updates the loyalty object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: LoyaltyClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        loyaltyPoints: LoyaltyPointsSchema.exactOptional(),
        messages: z
          .array(MessageSchema)
          .meta({
            description:
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
          })
          .exactOptional(),
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
        secondaryLoyaltyPoints: LoyaltyPointsSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema),
  postWalletobjectsV1LoyaltyObjectResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/loyaltyObject/{resourceId}/addMessage',
      tags: ['loyaltyobject'],
      description: 'Adds a message to the loyalty object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(LoyaltyObjectAddMessageResponseSchema),
  postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/loyaltyObject/{resourceId}/modifyLinkedOfferObjects',
      tags: ['loyaltyobject'],
      description: 'Modifies linked offer objects for the loyalty object with the given ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        linkedOfferObjectIds: ModifyLinkedOfferObjectsSchema.exactOptional(),
      }),
    )
    .output(LoyaltyObjectSchema),
  getWalletobjectsV1OfferClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/offerClass',
      tags: ['offerclass'],
      description: 'Returns a list of all offer classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(OfferClassListResponseSchema),
  postWalletobjectsV1OfferClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/offerClass',
      tags: ['offerclass'],
      description: 'Inserts an offer class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        helpUri: UriSchema.exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedDetails: LocalizedStringSchema.exactOptional(),
        localizedFinePrint: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedProvider: LocalizedStringSchema.exactOptional(),
        localizedShortTitle: LocalizedStringSchema.exactOptional(),
        localizedTitle: LocalizedStringSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        titleImage: ImageSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the offer.' })
          .exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(OfferClassSchema),
  getWalletobjectsV1OfferClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/offerClass/{resourceId}',
      tags: ['offerclass'],
      description: 'Returns the offer class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OfferClassSchema),
  putWalletobjectsV1OfferClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/offerClass/{resourceId}',
      tags: ['offerclass'],
      description: 'Updates the offer class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        helpUri: UriSchema.exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedDetails: LocalizedStringSchema.exactOptional(),
        localizedFinePrint: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedProvider: LocalizedStringSchema.exactOptional(),
        localizedShortTitle: LocalizedStringSchema.exactOptional(),
        localizedTitle: LocalizedStringSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        titleImage: ImageSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the offer.' })
          .exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(OfferClassSchema),
  patchWalletobjectsV1OfferClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/offerClass/{resourceId}',
      tags: ['offerclass'],
      description:
        'Updates the offer class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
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
        helpUri: UriSchema.exactOptional(),
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedDetails: LocalizedStringSchema.exactOptional(),
        localizedFinePrint: LocalizedStringSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        localizedProvider: LocalizedStringSchema.exactOptional(),
        localizedShortTitle: LocalizedStringSchema.exactOptional(),
        localizedTitle: LocalizedStringSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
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
        titleImage: ImageSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
        viewUnlockRequirement: z
          .enum([
            'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
            'UNLOCK_NOT_REQUIRED',
            'UNLOCK_REQUIRED_TO_VIEW',
          ])
          .meta({ description: 'View Unlock Requirement options for the offer.' })
          .exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(OfferClassSchema),
  postWalletobjectsV1OfferClassResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/offerClass/{resourceId}/addMessage',
      tags: ['offerclass'],
      description: 'Adds a message to the offer class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(OfferClassAddMessageResponseSchema),
  getWalletobjectsV1OfferObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/offerObject',
      tags: ['offerobject'],
      description: 'Returns a list of all offer objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(OfferObjectListResponseSchema),
  postWalletobjectsV1OfferObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/offerObject',
      tags: ['offerobject'],
      description: 'Inserts an offer object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: OfferClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(OfferObjectSchema),
  getWalletobjectsV1OfferObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/offerObject/{resourceId}',
      tags: ['offerobject'],
      description: 'Returns the offer object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OfferObjectSchema),
  putWalletobjectsV1OfferObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/offerObject/{resourceId}',
      tags: ['offerobject'],
      description: 'Updates the offer object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: OfferClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(OfferObjectSchema),
  patchWalletobjectsV1OfferObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/offerObject/{resourceId}',
      tags: ['offerobject'],
      description:
        'Updates the offer object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: OfferClassSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
          })
          .exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(OfferObjectSchema),
  postWalletobjectsV1OfferObjectResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/offerObject/{resourceId}/addMessage',
      tags: ['offerobject'],
      description: 'Adds a message to the offer object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(OfferObjectAddMessageResponseSchema),
  getWalletobjectsV1PermissionsResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/permissions/{resourceId}',
      tags: ['permissions'],
      description: 'Returns the permissions for the given issuer id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PermissionsSchema),
  putWalletobjectsV1PermissionsResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/permissions/{resourceId}',
      tags: ['permissions'],
      description: 'Updates the permissions for the given issuer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(PermissionsSchema),
  postWalletobjectsV1PrivateContentUploadPrivateData: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/privateContent/uploadPrivateData',
      tags: ['walletobjects'],
      description: 'Upload private data (text or URI) and returns an Id to be used in its place.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z
          .string()
          .meta({ description: 'The ID of the issuer sending the data.' })
          .exactOptional(),
        text: PrivateTextSchema.exactOptional(),
        uri: PrivateUriSchema.exactOptional(),
      }),
    )
    .output(UploadPrivateDataResponseSchema),
  postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/privateContent/{issuerId}/uploadPrivateImage',
      tags: ['media'],
      description: 'Uploads a private image and returns an Id to be used in its place.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        issuerId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UploadPrivateImageResponseSchema),
  postWalletobjectsV1SmartTap: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/smartTap',
      tags: ['smarttap'],
      description: 'Inserts the smart tap.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
    .output(SmartTapSchema),
  getWalletobjectsV1TransitClass: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/transitClass',
      tags: ['transitclass'],
      description: 'Returns a list of all transit classes for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issuerId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(TransitClassListResponseSchema),
  postWalletobjectsV1TransitClass: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/transitClass',
      tags: ['transitclass'],
      description: 'Inserts a transit class with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationOptions: ActivationOptionsSchema.exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customCarriageLabel: LocalizedStringSchema.exactOptional(),
        customCoachLabel: LocalizedStringSchema.exactOptional(),
        customConcessionCategoryLabel: LocalizedStringSchema.exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.exactOptional(),
        customDiscountMessageLabel: LocalizedStringSchema.exactOptional(),
        customFareClassLabel: LocalizedStringSchema.exactOptional(),
        customFareNameLabel: LocalizedStringSchema.exactOptional(),
        customOtherRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customPlatformLabel: LocalizedStringSchema.exactOptional(),
        customPurchaseFaceValueLabel: LocalizedStringSchema.exactOptional(),
        customPurchasePriceLabel: LocalizedStringSchema.exactOptional(),
        customPurchaseReceiptNumberLabel: LocalizedStringSchema.exactOptional(),
        customRouteRestrictionsDetailsLabel: LocalizedStringSchema.exactOptional(),
        customRouteRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customSeatLabel: LocalizedStringSchema.exactOptional(),
        customTicketNumberLabel: LocalizedStringSchema.exactOptional(),
        customTimeRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customTransitTerminusNameLabel: LocalizedStringSchema.exactOptional(),
        customZoneLabel: LocalizedStringSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        transitOperatorName: LocalizedStringSchema.exactOptional(),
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
        watermark: ImageSchema.exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(TransitClassSchema),
  getWalletobjectsV1TransitClassResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/transitClass/{resourceId}',
      tags: ['transitclass'],
      description: 'Returns the transit class with the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TransitClassSchema),
  putWalletobjectsV1TransitClassResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/transitClass/{resourceId}',
      tags: ['transitclass'],
      description: 'Updates the transit class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationOptions: ActivationOptionsSchema.exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customCarriageLabel: LocalizedStringSchema.exactOptional(),
        customCoachLabel: LocalizedStringSchema.exactOptional(),
        customConcessionCategoryLabel: LocalizedStringSchema.exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.exactOptional(),
        customDiscountMessageLabel: LocalizedStringSchema.exactOptional(),
        customFareClassLabel: LocalizedStringSchema.exactOptional(),
        customFareNameLabel: LocalizedStringSchema.exactOptional(),
        customOtherRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customPlatformLabel: LocalizedStringSchema.exactOptional(),
        customPurchaseFaceValueLabel: LocalizedStringSchema.exactOptional(),
        customPurchasePriceLabel: LocalizedStringSchema.exactOptional(),
        customPurchaseReceiptNumberLabel: LocalizedStringSchema.exactOptional(),
        customRouteRestrictionsDetailsLabel: LocalizedStringSchema.exactOptional(),
        customRouteRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customSeatLabel: LocalizedStringSchema.exactOptional(),
        customTicketNumberLabel: LocalizedStringSchema.exactOptional(),
        customTimeRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customTransitTerminusNameLabel: LocalizedStringSchema.exactOptional(),
        customZoneLabel: LocalizedStringSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        transitOperatorName: LocalizedStringSchema.exactOptional(),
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
        watermark: ImageSchema.exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(TransitClassSchema),
  patchWalletobjectsV1TransitClassResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/transitClass/{resourceId}',
      tags: ['transitclass'],
      description:
        'Updates the transit class referenced by the given class ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationOptions: ActivationOptionsSchema.exactOptional(),
        allowMultipleUsersPerObject: z
          .boolean()
          .meta({
            description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
          })
          .exactOptional(),
        callbackOptions: CallbackOptionsSchema.exactOptional(),
        classTemplateInfo: ClassTemplateInfoSchema.exactOptional(),
        countryCode: z
          .string()
          .meta({
            description:
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
          })
          .exactOptional(),
        customCarriageLabel: LocalizedStringSchema.exactOptional(),
        customCoachLabel: LocalizedStringSchema.exactOptional(),
        customConcessionCategoryLabel: LocalizedStringSchema.exactOptional(),
        customConfirmationCodeLabel: LocalizedStringSchema.exactOptional(),
        customDiscountMessageLabel: LocalizedStringSchema.exactOptional(),
        customFareClassLabel: LocalizedStringSchema.exactOptional(),
        customFareNameLabel: LocalizedStringSchema.exactOptional(),
        customOtherRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customPlatformLabel: LocalizedStringSchema.exactOptional(),
        customPurchaseFaceValueLabel: LocalizedStringSchema.exactOptional(),
        customPurchasePriceLabel: LocalizedStringSchema.exactOptional(),
        customPurchaseReceiptNumberLabel: LocalizedStringSchema.exactOptional(),
        customRouteRestrictionsDetailsLabel: LocalizedStringSchema.exactOptional(),
        customRouteRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customSeatLabel: LocalizedStringSchema.exactOptional(),
        customTicketNumberLabel: LocalizedStringSchema.exactOptional(),
        customTimeRestrictionsLabel: LocalizedStringSchema.exactOptional(),
        customTransitTerminusNameLabel: LocalizedStringSchema.exactOptional(),
        customZoneLabel: LocalizedStringSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
        hexBackgroundColor: z
          .string()
          .meta({
            description:
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
          })
          .exactOptional(),
        homepageUri: UriSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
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
        linksModuleData: LinksModuleDataSchema.exactOptional(),
        localizedIssuerName: LocalizedStringSchema.exactOptional(),
        locations: z
          .array(LatLongPointSchema)
          .meta({
            description:
              'Note: This field is currently not supported to trigger geo notifications.',
          })
          .exactOptional(),
        logo: ImageSchema.exactOptional(),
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
        review: ReviewSchema.exactOptional(),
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
        securityAnimation: SecurityAnimationSchema.exactOptional(),
        textModulesData: z
          .array(TextModuleDataSchema)
          .meta({
            description:
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
          })
          .exactOptional(),
        transitOperatorName: LocalizedStringSchema.exactOptional(),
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
        watermark: ImageSchema.exactOptional(),
        wordMark: ImageSchema.exactOptional(),
      }),
    )
    .output(TransitClassSchema),
  postWalletobjectsV1TransitClassResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/transitClass/{resourceId}/addMessage',
      tags: ['transitclass'],
      description: 'Adds a message to the transit class referenced by the given class ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(TransitClassAddMessageResponseSchema),
  getWalletobjectsV1TransitObject: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/transitObject',
      tags: ['transitobject'],
      description: 'Returns a list of all transit objects for a given issuer ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        classId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(TransitObjectListResponseSchema),
  postWalletobjectsV1TransitObject: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/transitObject',
      tags: ['transitobject'],
      description: 'Inserts an transit object with the given ID and properties.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationStatus: ActivationStatusSchema.exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: TransitClassSchema.exactOptional(),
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
        customConcessionCategory: LocalizedStringSchema.exactOptional(),
        customTicketStatus: LocalizedStringSchema.exactOptional(),
        deviceContext: DeviceContextSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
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
        purchaseDetails: PurchaseDetailsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        ticketLeg: TicketLegSchema.exactOptional(),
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
        ticketRestrictions: TicketRestrictionsSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(TransitObjectSchema),
  getWalletobjectsV1TransitObjectResourceId: oc
    .route({
      method: 'GET',
      path: '/walletobjects/v1/transitObject/{resourceId}',
      tags: ['transitobject'],
      description: 'Returns the transit object with the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TransitObjectSchema),
  putWalletobjectsV1TransitObjectResourceId: oc
    .route({
      method: 'PUT',
      path: '/walletobjects/v1/transitObject/{resourceId}',
      tags: ['transitobject'],
      description: 'Updates the transit object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationStatus: ActivationStatusSchema.exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: TransitClassSchema.exactOptional(),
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
        customConcessionCategory: LocalizedStringSchema.exactOptional(),
        customTicketStatus: LocalizedStringSchema.exactOptional(),
        deviceContext: DeviceContextSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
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
        purchaseDetails: PurchaseDetailsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        ticketLeg: TicketLegSchema.exactOptional(),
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
        ticketRestrictions: TicketRestrictionsSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(TransitObjectSchema),
  patchWalletobjectsV1TransitObjectResourceId: oc
    .route({
      method: 'PATCH',
      path: '/walletobjects/v1/transitObject/{resourceId}',
      tags: ['transitobject'],
      description:
        'Updates the transit object referenced by the given object ID. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationStatus: ActivationStatusSchema.exactOptional(),
        appLinkData: AppLinkDataSchema.exactOptional(),
        barcode: BarcodeSchema.exactOptional(),
        classId: z
          .string()
          .meta({
            description:
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
          })
          .exactOptional(),
        classReference: TransitClassSchema.exactOptional(),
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
        customConcessionCategory: LocalizedStringSchema.exactOptional(),
        customTicketStatus: LocalizedStringSchema.exactOptional(),
        deviceContext: DeviceContextSchema.exactOptional(),
        disableExpirationNotification: z
          .boolean()
          .meta({
            description:
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
          })
          .exactOptional(),
        groupingInfo: GroupingInfoSchema.exactOptional(),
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
        heroImage: ImageSchema.exactOptional(),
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
        infoModuleData: InfoModuleDataSchema.exactOptional(),
        linksModuleData: LinksModuleDataSchema.exactOptional(),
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
        passConstraints: PassConstraintsSchema.exactOptional(),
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
        purchaseDetails: PurchaseDetailsSchema.exactOptional(),
        rotatingBarcode: RotatingBarcodeSchema.exactOptional(),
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
        ticketLeg: TicketLegSchema.exactOptional(),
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
        ticketRestrictions: TicketRestrictionsSchema.exactOptional(),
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
        validTimeInterval: TimeIntervalSchema.exactOptional(),
        version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
      }),
    )
    .output(TransitObjectSchema),
  postWalletobjectsV1TransitObjectResourceIdAddMessage: oc
    .route({
      method: 'POST',
      path: '/walletobjects/v1/transitObject/{resourceId}/addMessage',
      tags: ['transitobject'],
      description: 'Adds a message to the transit object referenced by the given object ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        message: MessageSchema.exactOptional(),
      }),
    )
    .output(TransitObjectAddMessageResponseSchema),
}
