import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        confirmationCodeLabel: v.optional(
          v.pipe(
            v.picklist([
              'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
              'CONFIRMATION_CODE',
              'confirmationCode',
              'CONFIRMATION_NUMBER',
              'confirmationNumber',
              'ORDER_NUMBER',
              'orderNumber',
              'RESERVATION_NUMBER',
              'reservationNumber',
            ]),
            v.description(
              'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            ),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        customConfirmationCodeLabel: v.optional(LocalizedStringSchema),
        customGateLabel: v.optional(LocalizedStringSchema),
        customRowLabel: v.optional(LocalizedStringSchema),
        customSeatLabel: v.optional(LocalizedStringSchema),
        customSectionLabel: v.optional(LocalizedStringSchema),
        dateTime: v.optional(EventDateTimeSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            ),
          ),
        ),
        eventName: v.optional(LocalizedStringSchema),
        finePrint: v.optional(LocalizedStringSchema),
        gateLabel: v.optional(
          v.pipe(
            v.picklist([
              'GATE_LABEL_UNSPECIFIED',
              'GATE',
              'gate',
              'DOOR',
              'door',
              'ENTRANCE',
              'entrance',
            ]),
            v.description(
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(ImageSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        rowLabel: v.optional(
          v.pipe(
            v.picklist(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']),
            v.description(
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
        ),
        seatLabel: v.optional(
          v.pipe(
            v.picklist(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']),
            v.description(
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
        ),
        sectionLabel: v.optional(
          v.pipe(
            v.picklist(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater']),
            v.description(
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        venue: v.optional(EventVenueSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the event ticket.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        confirmationCodeLabel: v.optional(
          v.pipe(
            v.picklist([
              'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
              'CONFIRMATION_CODE',
              'confirmationCode',
              'CONFIRMATION_NUMBER',
              'confirmationNumber',
              'ORDER_NUMBER',
              'orderNumber',
              'RESERVATION_NUMBER',
              'reservationNumber',
            ]),
            v.description(
              'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            ),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        customConfirmationCodeLabel: v.optional(LocalizedStringSchema),
        customGateLabel: v.optional(LocalizedStringSchema),
        customRowLabel: v.optional(LocalizedStringSchema),
        customSeatLabel: v.optional(LocalizedStringSchema),
        customSectionLabel: v.optional(LocalizedStringSchema),
        dateTime: v.optional(EventDateTimeSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            ),
          ),
        ),
        eventName: v.optional(LocalizedStringSchema),
        finePrint: v.optional(LocalizedStringSchema),
        gateLabel: v.optional(
          v.pipe(
            v.picklist([
              'GATE_LABEL_UNSPECIFIED',
              'GATE',
              'gate',
              'DOOR',
              'door',
              'ENTRANCE',
              'entrance',
            ]),
            v.description(
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(ImageSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        rowLabel: v.optional(
          v.pipe(
            v.picklist(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']),
            v.description(
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
        ),
        seatLabel: v.optional(
          v.pipe(
            v.picklist(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']),
            v.description(
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
        ),
        sectionLabel: v.optional(
          v.pipe(
            v.picklist(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater']),
            v.description(
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        venue: v.optional(EventVenueSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the event ticket.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        confirmationCodeLabel: v.optional(
          v.pipe(
            v.picklist([
              'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
              'CONFIRMATION_CODE',
              'confirmationCode',
              'CONFIRMATION_NUMBER',
              'confirmationNumber',
              'ORDER_NUMBER',
              'orderNumber',
              'RESERVATION_NUMBER',
              'reservationNumber',
            ]),
            v.description(
              'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            ),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        customConfirmationCodeLabel: v.optional(LocalizedStringSchema),
        customGateLabel: v.optional(LocalizedStringSchema),
        customRowLabel: v.optional(LocalizedStringSchema),
        customSeatLabel: v.optional(LocalizedStringSchema),
        customSectionLabel: v.optional(LocalizedStringSchema),
        dateTime: v.optional(EventDateTimeSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            ),
          ),
        ),
        eventName: v.optional(LocalizedStringSchema),
        finePrint: v.optional(LocalizedStringSchema),
        gateLabel: v.optional(
          v.pipe(
            v.picklist([
              'GATE_LABEL_UNSPECIFIED',
              'GATE',
              'gate',
              'DOOR',
              'door',
              'ENTRANCE',
              'entrance',
            ]),
            v.description(
              'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(ImageSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        rowLabel: v.optional(
          v.pipe(
            v.picklist(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']),
            v.description(
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
        ),
        seatLabel: v.optional(
          v.pipe(
            v.picklist(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']),
            v.description(
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
        ),
        sectionLabel: v.optional(
          v.pipe(
            v.picklist(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater']),
            v.description(
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        venue: v.optional(EventVenueSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the event ticket.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(EventTicketClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        faceValue: v.optional(MoneySchema),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            ),
          ),
        ),
        linkedOfferIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        reservationInfo: v.optional(EventReservationInfoSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        seatInfo: v.optional(EventSeatSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        ticketHolderName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            ),
          ),
        ),
        ticketNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            ),
          ),
        ),
        ticketType: v.optional(LocalizedStringSchema),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(EventTicketClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        faceValue: v.optional(MoneySchema),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            ),
          ),
        ),
        linkedOfferIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        reservationInfo: v.optional(EventReservationInfoSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        seatInfo: v.optional(EventSeatSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        ticketHolderName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            ),
          ),
        ),
        ticketNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            ),
          ),
        ),
        ticketType: v.optional(LocalizedStringSchema),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(EventTicketClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        faceValue: v.optional(MoneySchema),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            ),
          ),
        ),
        linkedOfferIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        reservationInfo: v.optional(EventReservationInfoSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        seatInfo: v.optional(EventSeatSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        ticketHolderName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            ),
          ),
        ),
        ticketNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            ),
          ),
        ),
        ticketType: v.optional(LocalizedStringSchema),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        linkedOfferObjectIds: v.optional(ModifyLinkedOfferObjectsSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        boardingAndSeatingPolicy: v.optional(BoardingAndSeatingPolicySchema),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        destination: v.optional(AirportInfoSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        flightHeader: v.optional(FlightHeaderSchema),
        flightStatus: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            ),
          ),
        ),
        languageOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localBoardingDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localEstimatedOrActualArrivalDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localEstimatedOrActualDepartureDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localGateClosingDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
        ),
        localScheduledArrivalDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localScheduledDepartureDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        origin: v.optional(AirportInfoSchema),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the boarding pass.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        boardingAndSeatingPolicy: v.optional(BoardingAndSeatingPolicySchema),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        destination: v.optional(AirportInfoSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        flightHeader: v.optional(FlightHeaderSchema),
        flightStatus: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            ),
          ),
        ),
        languageOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localBoardingDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localEstimatedOrActualArrivalDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localEstimatedOrActualDepartureDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localGateClosingDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
        ),
        localScheduledArrivalDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localScheduledDepartureDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        origin: v.optional(AirportInfoSchema),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the boarding pass.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        boardingAndSeatingPolicy: v.optional(BoardingAndSeatingPolicySchema),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        destination: v.optional(AirportInfoSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        flightHeader: v.optional(FlightHeaderSchema),
        flightStatus: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            ),
          ),
        ),
        languageOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localBoardingDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localEstimatedOrActualArrivalDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localEstimatedOrActualDepartureDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localGateClosingDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
        ),
        localScheduledArrivalDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
        ),
        localScheduledDepartureDateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        origin: v.optional(AirportInfoSchema),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the boarding pass.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        boardingAndSeatingInfo: v.optional(BoardingAndSeatingInfoSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(FlightClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        passengerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            ),
          ),
        ),
        reservationInfo: v.optional(ReservationInfoSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        securityProgramLogo: v.optional(ImageSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        boardingAndSeatingInfo: v.optional(BoardingAndSeatingInfoSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(FlightClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        passengerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            ),
          ),
        ),
        reservationInfo: v.optional(ReservationInfoSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        securityProgramLogo: v.optional(ImageSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        boardingAndSeatingInfo: v.optional(BoardingAndSeatingInfoSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(FlightClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        passengerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            ),
          ),
        ),
        reservationInfo: v.optional(ReservationInfoSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        securityProgramLogo: v.optional(ImageSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the generic pass.'),
          ),
        ),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the generic pass.'),
          ),
        ),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the generic pass.'),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        cardTitle: v.optional(LocalizedStringSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            ),
          ),
        ),
        genericType: v.optional(
          v.pipe(
            v.literal('GENERIC_TYPE_UNSPECIFIED'),
            v.description('Specify which `GenericType` the card belongs to. Deprecated.'),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        header: v.optional(LocalizedStringSchema),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        logo: v.optional(ImageSchema),
        notifications: v.optional(NotificationsSchema),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
            ),
          ),
        ),
        subheader: v.optional(LocalizedStringSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        cardTitle: v.optional(LocalizedStringSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            ),
          ),
        ),
        genericType: v.optional(
          v.pipe(
            v.literal('GENERIC_TYPE_UNSPECIFIED'),
            v.description('Specify which `GenericType` the card belongs to. Deprecated.'),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        header: v.optional(LocalizedStringSchema),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        logo: v.optional(ImageSchema),
        notifications: v.optional(NotificationsSchema),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
            ),
          ),
        ),
        subheader: v.optional(LocalizedStringSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        cardTitle: v.optional(LocalizedStringSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            ),
          ),
        ),
        genericType: v.optional(
          v.pipe(
            v.literal('GENERIC_TYPE_UNSPECIFIED'),
            v.description('Specify which `GenericType` the card belongs to. Deprecated.'),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        header: v.optional(LocalizedStringSchema),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        logo: v.optional(ImageSchema),
        notifications: v.optional(NotificationsSchema),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
            ),
          ),
        ),
        subheader: v.optional(LocalizedStringSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowBarcodeRedemption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            ),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        cardNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the card number, such as "Card Number".'),
          ),
        ),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        eventNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for event number, such as "Target Event #".'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedCardNumberLabel: v.optional(LocalizedStringSchema),
        localizedEventNumberLabel: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedMerchantName: v.optional(LocalizedStringSchema),
        localizedPinLabel: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        merchantName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        pinLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the PIN, such as "4-digit PIN".'),
          ),
        ),
        programLogo: v.optional(ImageSchema),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the gift card.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowBarcodeRedemption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            ),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        cardNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the card number, such as "Card Number".'),
          ),
        ),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        eventNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for event number, such as "Target Event #".'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedCardNumberLabel: v.optional(LocalizedStringSchema),
        localizedEventNumberLabel: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedMerchantName: v.optional(LocalizedStringSchema),
        localizedPinLabel: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        merchantName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        pinLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the PIN, such as "4-digit PIN".'),
          ),
        ),
        programLogo: v.optional(ImageSchema),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the gift card.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowBarcodeRedemption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            ),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        cardNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the card number, such as "Card Number".'),
          ),
        ),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        eventNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for event number, such as "Target Event #".'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedCardNumberLabel: v.optional(LocalizedStringSchema),
        localizedEventNumberLabel: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedMerchantName: v.optional(LocalizedStringSchema),
        localizedPinLabel: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        merchantName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        pinLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the PIN, such as "4-digit PIN".'),
          ),
        ),
        programLogo: v.optional(ImageSchema),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the gift card.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        balance: v.optional(MoneySchema),
        balanceUpdateTime: v.optional(DateTimeSchema),
        barcode: v.optional(BarcodeSchema),
        cardNumber: v.optional(v.pipe(v.string(), v.description("Required. The card's number."))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(GiftCardClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        eventNumber: v.optional(
          v.pipe(
            v.string(),
            v.description("The card's event number, an optional field used by some gift cards."),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        pin: v.optional(v.pipe(v.string(), v.description("The card's PIN."))),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        balance: v.optional(MoneySchema),
        balanceUpdateTime: v.optional(DateTimeSchema),
        barcode: v.optional(BarcodeSchema),
        cardNumber: v.optional(v.pipe(v.string(), v.description("Required. The card's number."))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(GiftCardClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        eventNumber: v.optional(
          v.pipe(
            v.string(),
            v.description("The card's event number, an optional field used by some gift cards."),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        pin: v.optional(v.pipe(v.string(), v.description("The card's PIN."))),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        balance: v.optional(MoneySchema),
        balanceUpdateTime: v.optional(DateTimeSchema),
        barcode: v.optional(BarcodeSchema),
        cardNumber: v.optional(v.pipe(v.string(), v.description("Required. The card's number."))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(GiftCardClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        eventNumber: v.optional(
          v.pipe(
            v.string(),
            v.description("The card's event number, an optional field used by some gift cards."),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        pin: v.optional(v.pipe(v.string(), v.description("The card's PIN."))),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactInfo: v.optional(IssuerContactInfoSchema),
        homepageUrl: v.optional(
          v.pipe(v.string(), v.description("URL for the issuer's home page.")),
        ),
        issuerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The account name of the issuer.'))),
        smartTapMerchantData: v.optional(SmartTapMerchantDataSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactInfo: v.optional(IssuerContactInfoSchema),
        homepageUrl: v.optional(
          v.pipe(v.string(), v.description("URL for the issuer's home page.")),
        ),
        issuerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The account name of the issuer.'))),
        smartTapMerchantData: v.optional(SmartTapMerchantDataSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        contactInfo: v.optional(IssuerContactInfoSchema),
        homepageUrl: v.optional(
          v.pipe(v.string(), v.description("URL for the issuer's home page.")),
        ),
        issuerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The account name of the issuer.'))),
        smartTapMerchantData: v.optional(SmartTapMerchantDataSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jwt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
            ),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountIdLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        accountNameLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        discoverableProgram: v.optional(DiscoverableProgramSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedAccountIdLabel: v.optional(LocalizedStringSchema),
        localizedAccountNameLabel: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedProgramName: v.optional(LocalizedStringSchema),
        localizedRewardsTier: v.optional(LocalizedStringSchema),
        localizedRewardsTierLabel: v.optional(LocalizedStringSchema),
        localizedSecondaryRewardsTier: v.optional(LocalizedStringSchema),
        localizedSecondaryRewardsTierLabel: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        programLogo: v.optional(ImageSchema),
        programName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        rewardsTier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        rewardsTierLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        secondaryRewardsTier: v.optional(
          v.pipe(
            v.string(),
            v.description('The secondary rewards tier, such as "Gold" or "Platinum."'),
          ),
        ),
        secondaryRewardsTierLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The secondary rewards tier label, such as "Rewards Tier."'),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the loyalty card.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountIdLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        accountNameLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        discoverableProgram: v.optional(DiscoverableProgramSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedAccountIdLabel: v.optional(LocalizedStringSchema),
        localizedAccountNameLabel: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedProgramName: v.optional(LocalizedStringSchema),
        localizedRewardsTier: v.optional(LocalizedStringSchema),
        localizedRewardsTierLabel: v.optional(LocalizedStringSchema),
        localizedSecondaryRewardsTier: v.optional(LocalizedStringSchema),
        localizedSecondaryRewardsTierLabel: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        programLogo: v.optional(ImageSchema),
        programName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        rewardsTier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        rewardsTierLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        secondaryRewardsTier: v.optional(
          v.pipe(
            v.string(),
            v.description('The secondary rewards tier, such as "Gold" or "Platinum."'),
          ),
        ),
        secondaryRewardsTierLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The secondary rewards tier label, such as "Rewards Tier."'),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the loyalty card.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountIdLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        accountNameLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        discoverableProgram: v.optional(DiscoverableProgramSchema),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedAccountIdLabel: v.optional(LocalizedStringSchema),
        localizedAccountNameLabel: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedProgramName: v.optional(LocalizedStringSchema),
        localizedRewardsTier: v.optional(LocalizedStringSchema),
        localizedRewardsTierLabel: v.optional(LocalizedStringSchema),
        localizedSecondaryRewardsTier: v.optional(LocalizedStringSchema),
        localizedSecondaryRewardsTierLabel: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        programLogo: v.optional(ImageSchema),
        programName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        rewardsTier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        rewardsTierLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        secondaryRewardsTier: v.optional(
          v.pipe(
            v.string(),
            v.description('The secondary rewards tier, such as "Gold" or "Platinum."'),
          ),
        ),
        secondaryRewardsTierLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The secondary rewards tier label, such as "Rewards Tier."'),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the loyalty card.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        accountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(LoyaltyClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            ),
          ),
        ),
        linkedOfferIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        loyaltyPoints: v.optional(LoyaltyPointsSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        secondaryLoyaltyPoints: v.optional(LoyaltyPointsSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        accountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(LoyaltyClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            ),
          ),
        ),
        linkedOfferIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        loyaltyPoints: v.optional(LoyaltyPointsSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        secondaryLoyaltyPoints: v.optional(LoyaltyPointsSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        accountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(LoyaltyClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            ),
          ),
        ),
        linkedOfferIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        loyaltyPoints: v.optional(LoyaltyPointsSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        secondaryLoyaltyPoints: v.optional(LoyaltyPointsSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        linkedOfferObjectIds: v.optional(ModifyLinkedOfferObjectsSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        details: v.optional(v.pipe(v.string(), v.description('The details of the offer.'))),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        finePrint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            ),
          ),
        ),
        helpUri: v.optional(UriSchema),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedDetails: v.optional(LocalizedStringSchema),
        localizedFinePrint: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedProvider: v.optional(LocalizedStringSchema),
        localizedShortTitle: v.optional(LocalizedStringSchema),
        localizedTitle: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        redemptionChannel: v.optional(
          v.pipe(
            v.picklist([
              'REDEMPTION_CHANNEL_UNSPECIFIED',
              'INSTORE',
              'instore',
              'ONLINE',
              'online',
              'BOTH',
              'both',
              'TEMPORARY_PRICE_REDUCTION',
              'temporaryPriceReduction',
            ]),
            v.description('Required. The redemption channels applicable to this offer.'),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        shortTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        titleImage: v.optional(ImageSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the offer.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        details: v.optional(v.pipe(v.string(), v.description('The details of the offer.'))),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        finePrint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            ),
          ),
        ),
        helpUri: v.optional(UriSchema),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedDetails: v.optional(LocalizedStringSchema),
        localizedFinePrint: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedProvider: v.optional(LocalizedStringSchema),
        localizedShortTitle: v.optional(LocalizedStringSchema),
        localizedTitle: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        redemptionChannel: v.optional(
          v.pipe(
            v.picklist([
              'REDEMPTION_CHANNEL_UNSPECIFIED',
              'INSTORE',
              'instore',
              'ONLINE',
              'online',
              'BOTH',
              'both',
              'TEMPORARY_PRICE_REDUCTION',
              'temporaryPriceReduction',
            ]),
            v.description('Required. The redemption channels applicable to this offer.'),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        shortTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        titleImage: v.optional(ImageSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the offer.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        details: v.optional(v.pipe(v.string(), v.description('The details of the offer.'))),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        finePrint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            ),
          ),
        ),
        helpUri: v.optional(UriSchema),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedDetails: v.optional(LocalizedStringSchema),
        localizedFinePrint: v.optional(LocalizedStringSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        localizedProvider: v.optional(LocalizedStringSchema),
        localizedShortTitle: v.optional(LocalizedStringSchema),
        localizedTitle: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        redemptionChannel: v.optional(
          v.pipe(
            v.picklist([
              'REDEMPTION_CHANNEL_UNSPECIFIED',
              'INSTORE',
              'instore',
              'ONLINE',
              'online',
              'BOTH',
              'both',
              'TEMPORARY_PRICE_REDUCTION',
              'temporaryPriceReduction',
            ]),
            v.description('Required. The redemption channels applicable to this offer.'),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        shortTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        titleImage: v.optional(ImageSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the offer.'),
          ),
        ),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(OfferClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(OfferClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(OfferClassSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(
          v.pipe(v.string(), v.description('ID of the issuer the list of permissions refer to.')),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description('The complete list of permissions for the issuer account.'),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(
          v.pipe(v.string(), v.description('The ID of the issuer sending the data.')),
        ),
        text: v.optional(PrivateTextSchema),
        uri: v.optional(PrivateUriSchema),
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
      v.object({
        issuerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
            ),
          ),
        ),
        infos: v.optional(
          v.pipe(
            v.array(IssuerToUserInfoSchema),
            v.description('Communication from merchant to user.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
            ),
          ),
        ),
        merchantId: v.optional(
          v.pipe(
            v.string(),
            v.description('Smart Tap merchant ID of who engaged in the Smart Tap interaction.'),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationOptions: v.optional(ActivationOptionsSchema),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        customCarriageLabel: v.optional(LocalizedStringSchema),
        customCoachLabel: v.optional(LocalizedStringSchema),
        customConcessionCategoryLabel: v.optional(LocalizedStringSchema),
        customConfirmationCodeLabel: v.optional(LocalizedStringSchema),
        customDiscountMessageLabel: v.optional(LocalizedStringSchema),
        customFareClassLabel: v.optional(LocalizedStringSchema),
        customFareNameLabel: v.optional(LocalizedStringSchema),
        customOtherRestrictionsLabel: v.optional(LocalizedStringSchema),
        customPlatformLabel: v.optional(LocalizedStringSchema),
        customPurchaseFaceValueLabel: v.optional(LocalizedStringSchema),
        customPurchasePriceLabel: v.optional(LocalizedStringSchema),
        customPurchaseReceiptNumberLabel: v.optional(LocalizedStringSchema),
        customRouteRestrictionsDetailsLabel: v.optional(LocalizedStringSchema),
        customRouteRestrictionsLabel: v.optional(LocalizedStringSchema),
        customSeatLabel: v.optional(LocalizedStringSchema),
        customTicketNumberLabel: v.optional(LocalizedStringSchema),
        customTimeRestrictionsLabel: v.optional(LocalizedStringSchema),
        customTransitTerminusNameLabel: v.optional(LocalizedStringSchema),
        customZoneLabel: v.optional(LocalizedStringSchema),
        enableSingleLegItinerary: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        languageOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(ImageSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        transitOperatorName: v.optional(LocalizedStringSchema),
        transitType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Required. The type of transit this class represents, such as "bus".'),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the transit ticket.'),
          ),
        ),
        watermark: v.optional(ImageSchema),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationOptions: v.optional(ActivationOptionsSchema),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        customCarriageLabel: v.optional(LocalizedStringSchema),
        customCoachLabel: v.optional(LocalizedStringSchema),
        customConcessionCategoryLabel: v.optional(LocalizedStringSchema),
        customConfirmationCodeLabel: v.optional(LocalizedStringSchema),
        customDiscountMessageLabel: v.optional(LocalizedStringSchema),
        customFareClassLabel: v.optional(LocalizedStringSchema),
        customFareNameLabel: v.optional(LocalizedStringSchema),
        customOtherRestrictionsLabel: v.optional(LocalizedStringSchema),
        customPlatformLabel: v.optional(LocalizedStringSchema),
        customPurchaseFaceValueLabel: v.optional(LocalizedStringSchema),
        customPurchasePriceLabel: v.optional(LocalizedStringSchema),
        customPurchaseReceiptNumberLabel: v.optional(LocalizedStringSchema),
        customRouteRestrictionsDetailsLabel: v.optional(LocalizedStringSchema),
        customRouteRestrictionsLabel: v.optional(LocalizedStringSchema),
        customSeatLabel: v.optional(LocalizedStringSchema),
        customTicketNumberLabel: v.optional(LocalizedStringSchema),
        customTimeRestrictionsLabel: v.optional(LocalizedStringSchema),
        customTransitTerminusNameLabel: v.optional(LocalizedStringSchema),
        customZoneLabel: v.optional(LocalizedStringSchema),
        enableSingleLegItinerary: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        languageOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(ImageSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        transitOperatorName: v.optional(LocalizedStringSchema),
        transitType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Required. The type of transit this class represents, such as "bus".'),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the transit ticket.'),
          ),
        ),
        watermark: v.optional(ImageSchema),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationOptions: v.optional(ActivationOptionsSchema),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(CallbackOptionsSchema),
        classTemplateInfo: v.optional(ClassTemplateInfoSchema),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
        ),
        customCarriageLabel: v.optional(LocalizedStringSchema),
        customCoachLabel: v.optional(LocalizedStringSchema),
        customConcessionCategoryLabel: v.optional(LocalizedStringSchema),
        customConfirmationCodeLabel: v.optional(LocalizedStringSchema),
        customDiscountMessageLabel: v.optional(LocalizedStringSchema),
        customFareClassLabel: v.optional(LocalizedStringSchema),
        customFareNameLabel: v.optional(LocalizedStringSchema),
        customOtherRestrictionsLabel: v.optional(LocalizedStringSchema),
        customPlatformLabel: v.optional(LocalizedStringSchema),
        customPurchaseFaceValueLabel: v.optional(LocalizedStringSchema),
        customPurchasePriceLabel: v.optional(LocalizedStringSchema),
        customPurchaseReceiptNumberLabel: v.optional(LocalizedStringSchema),
        customRouteRestrictionsDetailsLabel: v.optional(LocalizedStringSchema),
        customRouteRestrictionsLabel: v.optional(LocalizedStringSchema),
        customSeatLabel: v.optional(LocalizedStringSchema),
        customTicketNumberLabel: v.optional(LocalizedStringSchema),
        customTimeRestrictionsLabel: v.optional(LocalizedStringSchema),
        customTransitTerminusNameLabel: v.optional(LocalizedStringSchema),
        customZoneLabel: v.optional(LocalizedStringSchema),
        enableSingleLegItinerary: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(UriSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        issuerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        languageOverride: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
        ),
        linksModuleData: v.optional(LinksModuleDataSchema),
        localizedIssuerName: v.optional(LocalizedStringSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(ImageSchema),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        multipleDevicesAndHoldersAllowedStatus: v.optional(
          v.pipe(
            v.picklist([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]),
            v.description(
              'Identifies whether multiple users and devices will save the same object referencing this class.',
            ),
          ),
        ),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(ReviewSchema),
        reviewStatus: v.optional(
          v.pipe(
            v.picklist([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]),
            v.description(
              'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            ),
          ),
        ),
        securityAnimation: v.optional(SecurityAnimationSchema),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        transitOperatorName: v.optional(LocalizedStringSchema),
        transitType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Required. The type of transit this class represents, such as "bus".'),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
        viewUnlockRequirement: v.optional(
          v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the transit ticket.'),
          ),
        ),
        watermark: v.optional(ImageSchema),
        wordMark: v.optional(ImageSchema),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        classId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        token: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationStatus: v.optional(ActivationStatusSchema),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(TransitClassSchema),
        concessionCategory: v.optional(
          v.pipe(
            v.picklist([
              'CONCESSION_CATEGORY_UNSPECIFIED',
              'ADULT',
              'adult',
              'CHILD',
              'child',
              'SENIOR',
              'senior',
            ]),
            v.description('The concession category for the ticket.'),
          ),
        ),
        customConcessionCategory: v.optional(LocalizedStringSchema),
        customTicketStatus: v.optional(LocalizedStringSchema),
        deviceContext: v.optional(DeviceContextSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        passengerNames: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            ),
          ),
        ),
        passengerType: v.optional(
          v.pipe(
            v.picklist([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]),
            v.description('The number of passengers.'),
          ),
        ),
        purchaseDetails: v.optional(PurchaseDetailsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        ticketLeg: v.optional(TicketLegSchema),
        ticketLegs: v.optional(
          v.pipe(
            v.array(TicketLegSchema),
            v.description(
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
        ),
        ticketNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            ),
          ),
        ),
        ticketRestrictions: v.optional(TicketRestrictionsSchema),
        ticketStatus: v.optional(
          v.pipe(
            v.picklist([
              'TICKET_STATUS_UNSPECIFIED',
              'USED',
              'used',
              'REFUNDED',
              'refunded',
              'EXCHANGED',
              'exchanged',
            ]),
            v.description(
              'The status of the ticket. For states which affect display, use the `state` field instead.',
            ),
          ),
        ),
        tripId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            ),
          ),
        ),
        tripType: v.optional(
          v.pipe(
            v.picklist(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay']),
            v.description(
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationStatus: v.optional(ActivationStatusSchema),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(TransitClassSchema),
        concessionCategory: v.optional(
          v.pipe(
            v.picklist([
              'CONCESSION_CATEGORY_UNSPECIFIED',
              'ADULT',
              'adult',
              'CHILD',
              'child',
              'SENIOR',
              'senior',
            ]),
            v.description('The concession category for the ticket.'),
          ),
        ),
        customConcessionCategory: v.optional(LocalizedStringSchema),
        customTicketStatus: v.optional(LocalizedStringSchema),
        deviceContext: v.optional(DeviceContextSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        passengerNames: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            ),
          ),
        ),
        passengerType: v.optional(
          v.pipe(
            v.picklist([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]),
            v.description('The number of passengers.'),
          ),
        ),
        purchaseDetails: v.optional(PurchaseDetailsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        ticketLeg: v.optional(TicketLegSchema),
        ticketLegs: v.optional(
          v.pipe(
            v.array(TicketLegSchema),
            v.description(
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
        ),
        ticketNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            ),
          ),
        ),
        ticketRestrictions: v.optional(TicketRestrictionsSchema),
        ticketStatus: v.optional(
          v.pipe(
            v.picklist([
              'TICKET_STATUS_UNSPECIFIED',
              'USED',
              'used',
              'REFUNDED',
              'refunded',
              'EXCHANGED',
              'exchanged',
            ]),
            v.description(
              'The status of the ticket. For states which affect display, use the `state` field instead.',
            ),
          ),
        ),
        tripId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            ),
          ),
        ),
        tripType: v.optional(
          v.pipe(
            v.picklist(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay']),
            v.description(
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationStatus: v.optional(ActivationStatusSchema),
        appLinkData: v.optional(AppLinkDataSchema),
        barcode: v.optional(BarcodeSchema),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(TransitClassSchema),
        concessionCategory: v.optional(
          v.pipe(
            v.picklist([
              'CONCESSION_CATEGORY_UNSPECIFIED',
              'ADULT',
              'adult',
              'CHILD',
              'child',
              'SENIOR',
              'senior',
            ]),
            v.description('The concession category for the ticket.'),
          ),
        ),
        customConcessionCategory: v.optional(LocalizedStringSchema),
        customTicketStatus: v.optional(LocalizedStringSchema),
        deviceContext: v.optional(DeviceContextSchema),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(GroupingInfoSchema),
        hasLinkedDevice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        heroImage: v.optional(ImageSchema),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
        ),
        imageModulesData: v.optional(
          v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
        ),
        infoModuleData: v.optional(InfoModuleDataSchema),
        linksModuleData: v.optional(LinksModuleDataSchema),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
        ),
        passConstraints: v.optional(PassConstraintsSchema),
        passengerNames: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            ),
          ),
        ),
        passengerType: v.optional(
          v.pipe(
            v.picklist([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]),
            v.description('The number of passengers.'),
          ),
        ),
        purchaseDetails: v.optional(PurchaseDetailsSchema),
        rotatingBarcode: v.optional(RotatingBarcodeSchema),
        smartTapRedemptionValue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]),
            v.description(
              'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
        ),
        ticketLeg: v.optional(TicketLegSchema),
        ticketLegs: v.optional(
          v.pipe(
            v.array(TicketLegSchema),
            v.description(
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
        ),
        ticketNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            ),
          ),
        ),
        ticketRestrictions: v.optional(TicketRestrictionsSchema),
        ticketStatus: v.optional(
          v.pipe(
            v.picklist([
              'TICKET_STATUS_UNSPECIFIED',
              'USED',
              'used',
              'REFUNDED',
              'refunded',
              'EXCHANGED',
              'exchanged',
            ]),
            v.description(
              'The status of the ticket. For states which affect display, use the `state` field instead.',
            ),
          ),
        ),
        tripId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            ),
          ),
        ),
        tripType: v.optional(
          v.pipe(
            v.picklist(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay']),
            v.description(
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            ),
          ),
        ),
        validTimeInterval: v.optional(TimeIntervalSchema),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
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
      v.object({
        resourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        message: v.optional(MessageSchema),
      }),
    )
    .output(TransitObjectAddMessageResponseSchema),
}
