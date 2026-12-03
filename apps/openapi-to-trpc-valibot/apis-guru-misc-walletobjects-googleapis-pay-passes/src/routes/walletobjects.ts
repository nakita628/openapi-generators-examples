import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const walletobjectsRouter = t.router({
  getWalletobjectsV1EventTicketClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(EventTicketClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          allowMultipleUsersPerObject: v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          confirmationCodeLabel: v.pipe(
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
          countryCode: v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
          customConfirmationCodeLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            ),
          ),
          customGateLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            ),
          ),
          customRowLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
          customSeatLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
          customSectionLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
          dateTime: v.pipe(
            EventDateTimeSchema,
            v.description('The date & time information of the event.'),
          ),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          eventId: v.pipe(
            v.string(),
            v.description(
              'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            ),
          ),
          eventName: v.pipe(
            LocalizedStringSchema,
            v.description('Required. The name of the event, such as "LA Dodgers at SF Giants".'),
          ),
          finePrint: v.pipe(
            LocalizedStringSchema,
            v.description('The fine print, terms, or conditions of the ticket.'),
          ),
          gateLabel: v.pipe(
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
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          homepageUri: v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          issuerName: v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
          localizedIssuerName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          logo: v.pipe(
            ImageSchema,
            v.description(
              'The logo image of the ticket. This image is displayed in the card detail view of the app.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          review: v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
          reviewStatus: v.pipe(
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
          rowLabel: v.pipe(
            v.picklist(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']),
            v.description(
              'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
          seatLabel: v.pipe(
            v.picklist(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']),
            v.description(
              'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
          sectionLabel: v.pipe(
            v.picklist(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater']),
            v.description(
              'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          venue: v.pipe(EventVenueSchema, v.description('Event venue details.')),
          version: v.pipe(v.string(), v.description('Deprecated')),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the event ticket.'),
          ),
          wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
        }),
      ),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(EventTicketClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
        ),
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
        customConfirmationCodeLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            ),
          ),
        ),
        customGateLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            ),
          ),
        ),
        customRowLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
        ),
        customSeatLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
        ),
        customSectionLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
        ),
        dateTime: v.optional(
          v.pipe(EventDateTimeSchema, v.description('The date & time information of the event.')),
        ),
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
        eventName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Required. The name of the event, such as "LA Dodgers at SF Giants".'),
          ),
        ),
        finePrint: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('The fine print, terms, or conditions of the ticket.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The logo image of the ticket. This image is displayed in the card detail view of the app.',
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
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        venue: v.optional(v.pipe(EventVenueSchema, v.description('Event venue details.'))),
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
        ),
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
        customConfirmationCodeLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            ),
          ),
        ),
        customGateLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            ),
          ),
        ),
        customRowLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            ),
          ),
        ),
        customSeatLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            ),
          ),
        ),
        customSectionLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            ),
          ),
        ),
        dateTime: v.optional(
          v.pipe(EventDateTimeSchema, v.description('The date & time information of the event.')),
        ),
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
        eventName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Required. The name of the event, such as "LA Dodgers at SF Giants".'),
          ),
        ),
        finePrint: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('The fine print, terms, or conditions of the ticket.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The logo image of the ticket. This image is displayed in the card detail view of the app.',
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
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        venue: v.optional(v.pipe(EventVenueSchema, v.description('Event venue details.'))),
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClassResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(EventTicketClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(EventTicketObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
          barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          classReference: v.pipe(
            EventTicketClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
          disableExpirationNotification: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
          faceValue: v.pipe(
            MoneySchema,
            v.description(
              'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
            ),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasLinkedDevice: v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            ),
          ),
          linkedOfferIds: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          reservationInfo: v.pipe(
            EventReservationInfoSchema,
            v.description(
              'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
            ),
          ),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode type and value.'),
          ),
          seatInfo: v.pipe(EventSeatSchema, v.description('Seating details for this ticket.')),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
          state: v.pipe(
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
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          ticketHolderName: v.pipe(
            v.string(),
            v.description(
              'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            ),
          ),
          ticketNumber: v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            ),
          ),
          ticketType: v.pipe(
            LocalizedStringSchema,
            v.description(
              'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
        }),
      ),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(EventTicketObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            EventTicketClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        faceValue: v.optional(
          v.pipe(
            MoneySchema,
            v.description(
              'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        reservationInfo: v.optional(
          v.pipe(
            EventReservationInfoSchema,
            v.description(
              'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
            ),
          ),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
        seatInfo: v.optional(
          v.pipe(EventSeatSchema, v.description('Seating details for this ticket.')),
        ),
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
        ticketType: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
            ),
          ),
        ),
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            EventTicketClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        faceValue: v.optional(
          v.pipe(
            MoneySchema,
            v.description(
              'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        reservationInfo: v.optional(
          v.pipe(
            EventReservationInfoSchema,
            v.description(
              'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
            ),
          ),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
        seatInfo: v.optional(
          v.pipe(EventSeatSchema, v.description('Seating details for this ticket.')),
        ),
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
        ticketType: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
            ),
          ),
        ),
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(EventTicketObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        linkedOfferObjectIds: v.optional(
          v.pipe(
            ModifyLinkedOfferObjectsSchema,
            v.description('The linked offer object ids to add or remove from the object.'),
          ),
        ),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(FlightClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          allowMultipleUsersPerObject: v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
          boardingAndSeatingPolicy: v.pipe(
            BoardingAndSeatingPolicySchema,
            v.description(
              'Policies for boarding and seating. These will inform which labels will be shown to users.',
            ),
          ),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          countryCode: v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
          destination: v.pipe(AirportInfoSchema, v.description('Required. Destination airport.')),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          flightHeader: v.pipe(
            FlightHeaderSchema,
            v.description('Required. Information about the flight carrier and number.'),
          ),
          flightStatus: v.pipe(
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
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          homepageUri: v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          issuerName: v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            ),
          ),
          languageOverride: v.pipe(
            v.string(),
            v.description(
              'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
          localBoardingDateTime: v.pipe(
            v.string(),
            v.description(
              'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
          localEstimatedOrActualArrivalDateTime: v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
          localEstimatedOrActualDepartureDateTime: v.pipe(
            v.string(),
            v.description(
              'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
          localGateClosingDateTime: v.pipe(
            v.string(),
            v.description(
              'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
          localScheduledArrivalDateTime: v.pipe(
            v.string(),
            v.description(
              'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            ),
          ),
          localScheduledDepartureDateTime: v.pipe(
            v.string(),
            v.description(
              'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            ),
          ),
          localizedIssuerName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          origin: v.pipe(AirportInfoSchema, v.description('Required. Origin airport.')),
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          review: v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
          reviewStatus: v.pipe(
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
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the boarding pass.'),
          ),
          wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
        }),
      ),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(FlightClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        boardingAndSeatingPolicy: v.optional(
          v.pipe(
            BoardingAndSeatingPolicySchema,
            v.description(
              'Policies for boarding and seating. These will inform which labels will be shown to users.',
            ),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        destination: v.optional(
          v.pipe(AirportInfoSchema, v.description('Required. Destination airport.')),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        flightHeader: v.optional(
          v.pipe(
            FlightHeaderSchema,
            v.description('Required. Information about the flight carrier and number.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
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
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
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
        origin: v.optional(v.pipe(AirportInfoSchema, v.description('Required. Origin airport.'))),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        boardingAndSeatingPolicy: v.optional(
          v.pipe(
            BoardingAndSeatingPolicySchema,
            v.description(
              'Policies for boarding and seating. These will inform which labels will be shown to users.',
            ),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        destination: v.optional(
          v.pipe(AirportInfoSchema, v.description('Required. Destination airport.')),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        flightHeader: v.optional(
          v.pipe(
            FlightHeaderSchema,
            v.description('Required. Information about the flight carrier and number.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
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
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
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
        origin: v.optional(v.pipe(AirportInfoSchema, v.description('Required. Origin airport.'))),
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClassResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(FlightClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(FlightObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
          barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
          boardingAndSeatingInfo: v.pipe(
            BoardingAndSeatingInfoSchema,
            v.description('Passenger specific information about boarding and seating.'),
          ),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          classReference: v.pipe(
            FlightClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
          disableExpirationNotification: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            ),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasLinkedDevice: v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          passengerName: v.pipe(
            v.string(),
            v.description(
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            ),
          ),
          reservationInfo: v.pipe(
            ReservationInfoSchema,
            v.description('Required. Information about flight reservation.'),
          ),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode type and value.'),
          ),
          securityProgramLogo: v.pipe(
            ImageSchema,
            v.description('An image for the security program that applies to the passenger.'),
          ),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
          state: v.pipe(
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
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
        }),
      ),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(FlightObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        boardingAndSeatingInfo: v.optional(
          v.pipe(
            BoardingAndSeatingInfoSchema,
            v.description('Passenger specific information about boarding and seating.'),
          ),
        ),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            FlightClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        passengerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            ),
          ),
        ),
        reservationInfo: v.optional(
          v.pipe(
            ReservationInfoSchema,
            v.description('Required. Information about flight reservation.'),
          ),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
        securityProgramLogo: v.optional(
          v.pipe(
            ImageSchema,
            v.description('An image for the security program that applies to the passenger.'),
          ),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        boardingAndSeatingInfo: v.optional(
          v.pipe(
            BoardingAndSeatingInfoSchema,
            v.description('Passenger specific information about boarding and seating.'),
          ),
        ),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            FlightClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        passengerName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            ),
          ),
        ),
        reservationInfo: v.optional(
          v.pipe(
            ReservationInfoSchema,
            v.description('Required. Information about flight reservation.'),
          ),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
        securityProgramLogo: v.optional(
          v.pipe(
            ImageSchema,
            v.description('An image for the security program that applies to the passenger.'),
          ),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObjectResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(FlightObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(GenericClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the generic pass.'),
          ),
        }),
      ),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(GenericClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
        ),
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
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
        ),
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
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(GenericObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description(
              'Information about the partner app link. The maximum number of these fields displayed is 10.',
            ),
          ),
          barcode: v.pipe(
            BarcodeSchema,
            v.description(
              'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
            ),
          ),
          cardTitle: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
            ),
          ),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            ),
          ),
          genericType: v.pipe(
            v.literal('GENERIC_TYPE_UNSPECIFIED'),
            v.description('Specify which `GenericType` the card belongs to. Deprecated.'),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          header: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
            ),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
          logo: v.pipe(
            ImageSchema,
            v.description(
              'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
            ),
          ),
          notifications: v.pipe(
            NotificationsSchema,
            v.description('The notification settings that are enabled for this object.'),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode settings/details.'),
          ),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
          state: v.pipe(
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
          subheader: v.pipe(
            LocalizedStringSchema,
            v.description(
              'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
            ),
          ),
        }),
      ),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(GenericObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description(
              'Information about the partner app link. The maximum number of these fields displayed is 10.',
            ),
          ),
        ),
        barcode: v.optional(
          v.pipe(
            BarcodeSchema,
            v.description(
              'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
            ),
          ),
        ),
        cardTitle: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
            ),
          ),
        ),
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
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        header: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
            ),
          ),
        ),
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
            ),
          ),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        logo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            NotificationsSchema,
            v.description('The notification settings that are enabled for this object.'),
          ),
        ),
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode settings/details.')),
        ),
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
        subheader: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
            ),
          ),
        ),
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description(
              'Information about the partner app link. The maximum number of these fields displayed is 10.',
            ),
          ),
        ),
        barcode: v.optional(
          v.pipe(
            BarcodeSchema,
            v.description(
              'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
            ),
          ),
        ),
        cardTitle: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
            ),
          ),
        ),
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
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
        hasUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
        ),
        header: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
            ),
          ),
        ),
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
            ),
          ),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        logo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            NotificationsSchema,
            v.description('The notification settings that are enabled for this object.'),
          ),
        ),
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode settings/details.')),
        ),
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
        subheader: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
            ),
          ),
        ),
        textModulesData: v.optional(
          v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            ),
          ),
        ),
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
            ),
          ),
        ),
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(GiftCardClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          allowBarcodeRedemption: v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            ),
          ),
          allowMultipleUsersPerObject: v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          cardNumberLabel: v.pipe(
            v.string(),
            v.description('The label to display for the card number, such as "Card Number".'),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          countryCode: v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          eventNumberLabel: v.pipe(
            v.string(),
            v.description('The label to display for event number, such as "Target Event #".'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          homepageUri: v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          issuerName: v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
          localizedCardNumberLabel: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the card_number_label.'),
          ),
          localizedEventNumberLabel: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the event_number_label.'),
          ),
          localizedIssuerName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedMerchantName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedPinLabel: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the pin_label.'),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          merchantName: v.pipe(
            v.string(),
            v.description(
              'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          pinLabel: v.pipe(
            v.string(),
            v.description('The label to display for the PIN, such as "4-digit PIN".'),
          ),
          programLogo: v.pipe(
            ImageSchema,
            v.description(
              'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
            ),
          ),
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          review: v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
          reviewStatus: v.pipe(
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
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the gift card.'),
          ),
          wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
        }),
      ),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(GiftCardClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        cardNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the card number, such as "Card Number".'),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedCardNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the card_number_label.'),
          ),
        ),
        localizedEventNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the event_number_label.'),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedMerchantName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedPinLabel: v.optional(
          v.pipe(LocalizedStringSchema, v.description('Translated strings for the pin_label.')),
        ),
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
        programLogo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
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
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        cardNumberLabel: v.optional(
          v.pipe(
            v.string(),
            v.description('The label to display for the card number, such as "Card Number".'),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedCardNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the card_number_label.'),
          ),
        ),
        localizedEventNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the event_number_label.'),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedMerchantName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedPinLabel: v.optional(
          v.pipe(LocalizedStringSchema, v.description('Translated strings for the pin_label.')),
        ),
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
        programLogo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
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
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClassResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(GiftCardClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(GiftCardObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
          balance: v.pipe(MoneySchema, v.description("The card's monetary balance.")),
          balanceUpdateTime: v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
            ),
          ),
          barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
          cardNumber: v.pipe(v.string(), v.description("Required. The card's number.")),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          classReference: v.pipe(
            GiftCardClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
          disableExpirationNotification: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
          eventNumber: v.pipe(
            v.string(),
            v.description("The card's event number, an optional field used by some gift cards."),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasLinkedDevice: v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          pin: v.pipe(v.string(), v.description("The card's PIN.")),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode type and value.'),
          ),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
          state: v.pipe(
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
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
        }),
      ),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(GiftCardObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        balance: v.optional(v.pipe(MoneySchema, v.description("The card's monetary balance."))),
        balanceUpdateTime: v.optional(
          v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
            ),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        cardNumber: v.optional(v.pipe(v.string(), v.description("Required. The card's number."))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            GiftCardClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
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
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        pin: v.optional(v.pipe(v.string(), v.description("The card's PIN."))),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        balance: v.optional(v.pipe(MoneySchema, v.description("The card's monetary balance."))),
        balanceUpdateTime: v.optional(
          v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
            ),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        cardNumber: v.optional(v.pipe(v.string(), v.description("Required. The card's number."))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            GiftCardClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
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
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        pin: v.optional(v.pipe(v.string(), v.description("The card's PIN."))),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObjectResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(GiftCardObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1Issuer: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(IssuerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Issuer: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          contactInfo: v.pipe(
            IssuerContactInfoSchema,
            v.description('Issuer contact information.'),
          ),
          homepageUrl: v.pipe(v.string(), v.description("URL for the issuer's home page.")),
          issuerId: v.pipe(
            v.string(),
            v.description(
              'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            ),
          ),
          name: v.pipe(v.string(), v.description('The account name of the issuer.')),
          smartTapMerchantData: v.pipe(
            SmartTapMerchantDataSchema,
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
        }),
      ),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(IssuerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        contactInfo: v.optional(
          v.pipe(IssuerContactInfoSchema, v.description('Issuer contact information.')),
        ),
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
        smartTapMerchantData: v.optional(
          v.pipe(
            SmartTapMerchantDataSchema,
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
        ),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        contactInfo: v.optional(
          v.pipe(IssuerContactInfoSchema, v.description('Issuer contact information.')),
        ),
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
        smartTapMerchantData: v.optional(
          v.pipe(
            SmartTapMerchantDataSchema,
            v.description(
              'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            ),
          ),
        ),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Jwt: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          jwt: v.pipe(
            v.string(),
            v.description(
              'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
            ),
          ),
        }),
      ),
    )
    .output(JwtInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(LoyaltyClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          accountIdLabel: v.pipe(
            v.string(),
            v.description(
              'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          accountNameLabel: v.pipe(
            v.string(),
            v.description(
              'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          allowMultipleUsersPerObject: v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          countryCode: v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
          discoverableProgram: v.pipe(
            DiscoverableProgramSchema,
            v.description(
              'Information about how the class may be discovered and instantiated from within the Google Pay app.',
            ),
          ),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          homepageUri: v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          issuerName: v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
          localizedAccountIdLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedAccountNameLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedIssuerName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedProgramName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedRewardsTier: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedRewardsTierLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedSecondaryRewardsTier: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the secondary_rewards_tier.'),
          ),
          localizedSecondaryRewardsTierLabel: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the secondary_rewards_tier_label.'),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          programLogo: v.pipe(
            ImageSchema,
            v.description(
              'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
            ),
          ),
          programName: v.pipe(
            v.string(),
            v.description(
              'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          review: v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
          reviewStatus: v.pipe(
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
          rewardsTier: v.pipe(
            v.string(),
            v.description(
              'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          rewardsTierLabel: v.pipe(
            v.string(),
            v.description(
              'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          secondaryRewardsTier: v.pipe(
            v.string(),
            v.description('The secondary rewards tier, such as "Gold" or "Platinum."'),
          ),
          secondaryRewardsTierLabel: v.pipe(
            v.string(),
            v.description('The secondary rewards tier label, such as "Rewards Tier."'),
          ),
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the loyalty card.'),
          ),
          wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
        }),
      ),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(LoyaltyClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        discoverableProgram: v.optional(
          v.pipe(
            DiscoverableProgramSchema,
            v.description(
              'Information about how the class may be discovered and instantiated from within the Google Pay app.',
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedAccountIdLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedAccountNameLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedProgramName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedRewardsTier: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedRewardsTierLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedSecondaryRewardsTier: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the secondary_rewards_tier.'),
          ),
        ),
        localizedSecondaryRewardsTierLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the secondary_rewards_tier_label.'),
          ),
        ),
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
        programLogo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
            ),
          ),
        ),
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
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        discoverableProgram: v.optional(
          v.pipe(
            DiscoverableProgramSchema,
            v.description(
              'Information about how the class may be discovered and instantiated from within the Google Pay app.',
            ),
          ),
        ),
        enableSmartTap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedAccountIdLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedAccountNameLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedProgramName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedRewardsTier: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedRewardsTierLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedSecondaryRewardsTier: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the secondary_rewards_tier.'),
          ),
        ),
        localizedSecondaryRewardsTierLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the secondary_rewards_tier_label.'),
          ),
        ),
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
        programLogo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
            ),
          ),
        ),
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
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClassResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(LoyaltyClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(LoyaltyObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          accountId: v.pipe(
            v.string(),
            v.description(
              'The loyalty account identifier. Recommended maximum length is 20 characters.',
            ),
          ),
          accountName: v.pipe(
            v.string(),
            v.description(
              'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
          barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          classReference: v.pipe(
            LoyaltyClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
          disableExpirationNotification: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasLinkedDevice: v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            ),
          ),
          linkedOfferIds: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          loyaltyPoints: v.pipe(
            LoyaltyPointsSchema,
            v.description('The loyalty reward points label, balance, and type.'),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode type and value.'),
          ),
          secondaryLoyaltyPoints: v.pipe(
            LoyaltyPointsSchema,
            v.description(
              'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
            ),
          ),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            ),
          ),
          state: v.pipe(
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
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
        }),
      ),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(LoyaltyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            LoyaltyClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        loyaltyPoints: v.optional(
          v.pipe(
            LoyaltyPointsSchema,
            v.description('The loyalty reward points label, balance, and type.'),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
        secondaryLoyaltyPoints: v.optional(
          v.pipe(
            LoyaltyPointsSchema,
            v.description(
              'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
            ),
          ),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            LoyaltyClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        loyaltyPoints: v.optional(
          v.pipe(
            LoyaltyPointsSchema,
            v.description('The loyalty reward points label, balance, and type.'),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
        secondaryLoyaltyPoints: v.optional(
          v.pipe(
            LoyaltyPointsSchema,
            v.description(
              'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
            ),
          ),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(LoyaltyObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        linkedOfferObjectIds: v.optional(
          v.pipe(
            ModifyLinkedOfferObjectsSchema,
            v.description('The linked offer object ids to add or remove from the object.'),
          ),
        ),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(OfferClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          allowMultipleUsersPerObject: v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          countryCode: v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
          details: v.pipe(v.string(), v.description('The details of the offer.')),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          finePrint: v.pipe(
            v.string(),
            v.description(
              'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            ),
          ),
          helpUri: v.pipe(
            UriSchema,
            v.description(
              'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
            ),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          homepageUri: v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          issuerName: v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
          localizedDetails: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the details.'),
          ),
          localizedFinePrint: v.pipe(
            LocalizedStringSchema,
            v.description('Translated strings for the fine_print.'),
          ),
          localizedIssuerName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedProvider: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          localizedShortTitle: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the short title. Recommended maximum length is 20 characters.',
            ),
          ),
          localizedTitle: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          provider: v.pipe(
            v.string(),
            v.description(
              'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          redemptionChannel: v.pipe(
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
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          review: v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
          reviewStatus: v.pipe(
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
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          shortTitle: v.pipe(
            v.string(),
            v.description(
              'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          title: v.pipe(
            v.string(),
            v.description(
              'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          titleImage: v.pipe(
            ImageSchema,
            v.description(
              'The title image of the offer. This image is displayed in both the details and list views of the app.',
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the offer.'),
          ),
          wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
        }),
      ),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(OfferClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        helpUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
            ),
          ),
        ),
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedDetails: v.optional(
          v.pipe(LocalizedStringSchema, v.description('Translated strings for the details.')),
        ),
        localizedFinePrint: v.optional(
          v.pipe(LocalizedStringSchema, v.description('Translated strings for the fine_print.')),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedProvider: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedShortTitle: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the short title. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        localizedTitle: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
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
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
        ),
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
        titleImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The title image of the offer. This image is displayed in both the details and list views of the app.',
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
            v.description('View Unlock Requirement options for the offer.'),
          ),
        ),
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        helpUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
            ),
          ),
        ),
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedDetails: v.optional(
          v.pipe(LocalizedStringSchema, v.description('Translated strings for the details.')),
        ),
        localizedFinePrint: v.optional(
          v.pipe(LocalizedStringSchema, v.description('Translated strings for the fine_print.')),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedProvider: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        localizedShortTitle: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the short title. Recommended maximum length is 20 characters.',
            ),
          ),
        ),
        localizedTitle: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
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
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
        ),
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
        titleImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'The title image of the offer. This image is displayed in both the details and list views of the app.',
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
            v.description('View Unlock Requirement options for the offer.'),
          ),
        ),
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClassResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(OfferClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(OfferObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
          barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          classReference: v.pipe(
            OfferClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
          disableExpirationNotification: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasLinkedDevice: v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode type and value.'),
          ),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
          state: v.pipe(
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
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
        }),
      ),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(OfferObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            OfferClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            OfferClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            ),
          ),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObjectResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(OfferObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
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
    .output(PermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentUploadPrivateData: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.pipe(v.string(), v.description('The ID of the issuer sending the data.')),
          text: v.pipe(PrivateTextSchema, v.description('Private text data of the user.')),
          uri: v.pipe(PrivateUriSchema, v.description('Private URIs of the user.')),
        }),
      ),
    )
    .output(UploadPrivateDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issuerId: v.string(),
      }),
    )
    .output(UploadPrivateImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1SmartTap: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          id: v.pipe(
            v.string(),
            v.description(
              'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
            ),
          ),
          infos: v.pipe(
            v.array(IssuerToUserInfoSchema),
            v.description('Communication from merchant to user.'),
          ),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
            ),
          ),
          merchantId: v.pipe(
            v.string(),
            v.description('Smart Tap merchant ID of who engaged in the Smart Tap interaction.'),
          ),
        }),
      ),
    )
    .output(SmartTapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          issuerId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(TransitClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClass: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          activationOptions: v.pipe(
            ActivationOptionsSchema,
            v.description('Activation options for an activatable ticket.'),
          ),
          allowMultipleUsersPerObject: v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
          callbackOptions: v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
          classTemplateInfo: v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            ),
          ),
          countryCode: v.pipe(
            v.string(),
            v.description(
              "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            ),
          ),
          customCarriageLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
            ),
          ),
          customCoachLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
            ),
          ),
          customConcessionCategoryLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
            ),
          ),
          customConfirmationCodeLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
            ),
          ),
          customDiscountMessageLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
            ),
          ),
          customFareClassLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
            ),
          ),
          customFareNameLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
            ),
          ),
          customOtherRestrictionsLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
            ),
          ),
          customPlatformLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
            ),
          ),
          customPurchaseFaceValueLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
            ),
          ),
          customPurchasePriceLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
            ),
          ),
          customPurchaseReceiptNumberLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
            ),
          ),
          customRouteRestrictionsDetailsLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
            ),
          ),
          customRouteRestrictionsLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
            ),
          ),
          customSeatLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
            ),
          ),
          customTicketNumberLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
            ),
          ),
          customTimeRestrictionsLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
            ),
          ),
          customTransitTerminusNameLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
            ),
          ),
          customZoneLabel: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
            ),
          ),
          enableSingleLegItinerary: v.pipe(
            v.boolean(),
            v.description(
              'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            ),
          ),
          enableSmartTap: v.pipe(
            v.boolean(),
            v.description(
              'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          homepageUri: v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          issuerName: v.pipe(
            v.string(),
            v.description(
              'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          languageOverride: v.pipe(
            v.string(),
            v.description(
              'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            ),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
          localizedIssuerName: v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          logo: v.pipe(
            ImageSchema,
            v.description(
              'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          multipleDevicesAndHoldersAllowedStatus: v.pipe(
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
          redemptionIssuers: v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
          review: v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
          reviewStatus: v.pipe(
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
          securityAnimation: v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            ),
          ),
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          transitOperatorName: v.pipe(
            LocalizedStringSchema,
            v.description('The name of the transit operator.'),
          ),
          transitType: v.pipe(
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
          version: v.pipe(v.string(), v.description('Deprecated')),
          viewUnlockRequirement: v.pipe(
            v.picklist([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]),
            v.description('View Unlock Requirement options for the transit ticket.'),
          ),
          watermark: v.pipe(
            ImageSchema,
            v.description("Watermark image to display on the user's device."),
          ),
          wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
        }),
      ),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(TransitClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        activationOptions: v.optional(
          v.pipe(
            ActivationOptionsSchema,
            v.description('Activation options for an activatable ticket.'),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        customCarriageLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
            ),
          ),
        ),
        customCoachLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
            ),
          ),
        ),
        customConcessionCategoryLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
            ),
          ),
        ),
        customConfirmationCodeLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
            ),
          ),
        ),
        customDiscountMessageLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
            ),
          ),
        ),
        customFareClassLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
            ),
          ),
        ),
        customFareNameLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
            ),
          ),
        ),
        customOtherRestrictionsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
            ),
          ),
        ),
        customPlatformLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
            ),
          ),
        ),
        customPurchaseFaceValueLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
            ),
          ),
        ),
        customPurchasePriceLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
            ),
          ),
        ),
        customPurchaseReceiptNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
            ),
          ),
        ),
        customRouteRestrictionsDetailsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
            ),
          ),
        ),
        customRouteRestrictionsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
            ),
          ),
        ),
        customSeatLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
            ),
          ),
        ),
        customTicketNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
            ),
          ),
        ),
        customTimeRestrictionsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
            ),
          ),
        ),
        customTransitTerminusNameLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
            ),
          ),
        ),
        customZoneLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
            ),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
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
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        transitOperatorName: v.optional(
          v.pipe(LocalizedStringSchema, v.description('The name of the transit operator.')),
        ),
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
        watermark: v.optional(
          v.pipe(ImageSchema, v.description("Watermark image to display on the user's device.")),
        ),
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        activationOptions: v.optional(
          v.pipe(
            ActivationOptionsSchema,
            v.description('Activation options for an activatable ticket.'),
          ),
        ),
        allowMultipleUsersPerObject: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
          ),
        ),
        callbackOptions: v.optional(
          v.pipe(
            CallbackOptionsSchema,
            v.description(
              'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            ),
          ),
        ),
        classTemplateInfo: v.optional(
          v.pipe(
            ClassTemplateInfoSchema,
            v.description(
              'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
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
        customCarriageLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
            ),
          ),
        ),
        customCoachLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
            ),
          ),
        ),
        customConcessionCategoryLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
            ),
          ),
        ),
        customConfirmationCodeLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
            ),
          ),
        ),
        customDiscountMessageLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
            ),
          ),
        ),
        customFareClassLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
            ),
          ),
        ),
        customFareNameLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
            ),
          ),
        ),
        customOtherRestrictionsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
            ),
          ),
        ),
        customPlatformLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
            ),
          ),
        ),
        customPurchaseFaceValueLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
            ),
          ),
        ),
        customPurchasePriceLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
            ),
          ),
        ),
        customPurchaseReceiptNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
            ),
          ),
        ),
        customRouteRestrictionsDetailsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
            ),
          ),
        ),
        customRouteRestrictionsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
            ),
          ),
        ),
        customSeatLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
            ),
          ),
        ),
        customTicketNumberLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
            ),
          ),
        ),
        customTimeRestrictionsLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
            ),
          ),
        ),
        customTransitTerminusNameLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
            ),
          ),
        ),
        customZoneLabel: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
            ),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            ),
          ),
        ),
        hexBackgroundColor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
        ),
        homepageUri: v.optional(
          v.pipe(
            UriSchema,
            v.description(
              "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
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
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the object, both will be displayed.',
            ),
          ),
        ),
        localizedIssuerName: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            ),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
        ),
        logo: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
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
        redemptionIssuers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            ),
          ),
        ),
        review: v.optional(
          v.pipe(
            ReviewSchema,
            v.description(
              'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            ),
          ),
        ),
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
        securityAnimation: v.optional(
          v.pipe(
            SecurityAnimationSchema,
            v.description(
              'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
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
        transitOperatorName: v.optional(
          v.pipe(LocalizedStringSchema, v.description('The name of the transit operator.')),
        ),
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
        watermark: v.optional(
          v.pipe(ImageSchema, v.description("Watermark image to display on the user's device.")),
        ),
        wordMark: v.optional(v.pipe(ImageSchema, v.description('Deprecated.'))),
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClassResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(TransitClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          classId: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          token: v.string(),
        }),
      ),
    )
    .output(TransitObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          activationStatus: v.pipe(
            ActivationStatusSchema,
            v.description(
              'The activation status for the object. Required if the class has `activationOptions` set.',
            ),
          ),
          appLinkData: v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
          barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
          classId: v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
          classReference: v.pipe(
            TransitClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
          concessionCategory: v.pipe(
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
          customConcessionCategory: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
            ),
          ),
          customTicketStatus: v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
            ),
          ),
          deviceContext: v.pipe(
            DeviceContextSchema,
            v.description('Device context associated with the object.'),
          ),
          disableExpirationNotification: v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
          groupingInfo: v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
          hasLinkedDevice: v.pipe(
            v.boolean(),
            v.description(
              'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            ),
          ),
          hasUsers: v.pipe(
            v.boolean(),
            v.description('Indicates if the object has users. This field is set by the platform.'),
          ),
          heroImage: v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
          hexBackgroundColor: v.pipe(
            v.string(),
            v.description(
              'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            ),
          ),
          imageModulesData: v.pipe(
            v.array(ImageModuleDataSchema),
            v.description(
              'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            ),
          ),
          infoModuleData: v.pipe(
            InfoModuleDataSchema,
            v.description('Deprecated. Use textModulesData instead.'),
          ),
          linksModuleData: v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
          locations: v.pipe(
            v.array(LatLongPointSchema),
            v.description(
              'Note: This field is currently not supported to trigger geo notifications.',
            ),
          ),
          messages: v.pipe(
            v.array(MessageSchema),
            v.description(
              'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            ),
          ),
          passConstraints: v.pipe(
            PassConstraintsSchema,
            v.description('Pass constraints for the object.'),
          ),
          passengerNames: v.pipe(
            v.string(),
            v.description(
              'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            ),
          ),
          passengerType: v.pipe(
            v.picklist([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]),
            v.description('The number of passengers.'),
          ),
          purchaseDetails: v.pipe(
            PurchaseDetailsSchema,
            v.description('Purchase details for this ticket.'),
          ),
          rotatingBarcode: v.pipe(
            RotatingBarcodeSchema,
            v.description('The rotating barcode type and value.'),
          ),
          smartTapRedemptionValue: v.pipe(
            v.string(),
            v.description(
              'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            ),
          ),
          state: v.pipe(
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
          textModulesData: v.pipe(
            v.array(TextModuleDataSchema),
            v.description(
              'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            ),
          ),
          ticketLeg: v.pipe(
            TicketLegSchema,
            v.description(
              'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
          ticketLegs: v.pipe(
            v.array(TicketLegSchema),
            v.description(
              'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
          ticketNumber: v.pipe(
            v.string(),
            v.description(
              "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            ),
          ),
          ticketRestrictions: v.pipe(
            TicketRestrictionsSchema,
            v.description(
              'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
            ),
          ),
          ticketStatus: v.pipe(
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
          tripId: v.pipe(
            v.string(),
            v.description(
              'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            ),
          ),
          tripType: v.pipe(
            v.picklist(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay']),
            v.description(
              'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            ),
          ),
          validTimeInterval: v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
          version: v.pipe(v.string(), v.description('Deprecated')),
        }),
      ),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
      }),
    )
    .output(TransitObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        activationStatus: v.optional(
          v.pipe(
            ActivationStatusSchema,
            v.description(
              'The activation status for the object. Required if the class has `activationOptions` set.',
            ),
          ),
        ),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            TransitClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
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
        customConcessionCategory: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
            ),
          ),
        ),
        customTicketStatus: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
            ),
          ),
        ),
        deviceContext: v.optional(
          v.pipe(DeviceContextSchema, v.description('Device context associated with the object.')),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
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
        purchaseDetails: v.optional(
          v.pipe(PurchaseDetailsSchema, v.description('Purchase details for this ticket.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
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
        ticketLeg: v.optional(
          v.pipe(
            TicketLegSchema,
            v.description(
              'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
        ),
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
        ticketRestrictions: v.optional(
          v.pipe(
            TicketRestrictionsSchema,
            v.description(
              'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
            ),
          ),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        activationStatus: v.optional(
          v.pipe(
            ActivationStatusSchema,
            v.description(
              'The activation status for the object. Required if the class has `activationOptions` set.',
            ),
          ),
        ),
        appLinkData: v.optional(
          v.pipe(
            AppLinkDataSchema,
            v.description('Optional information about the partner app link.'),
          ),
        ),
        barcode: v.optional(v.pipe(BarcodeSchema, v.description('The barcode type and value.'))),
        classId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            ),
          ),
        ),
        classReference: v.optional(
          v.pipe(
            TransitClassSchema,
            v.description(
              'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            ),
          ),
        ),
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
        customConcessionCategory: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
            ),
          ),
        ),
        customTicketStatus: v.optional(
          v.pipe(
            LocalizedStringSchema,
            v.description(
              'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
            ),
          ),
        ),
        deviceContext: v.optional(
          v.pipe(DeviceContextSchema, v.description('Device context associated with the object.')),
        ),
        disableExpirationNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            ),
          ),
        ),
        groupingInfo: v.optional(
          v.pipe(
            GroupingInfoSchema,
            v.description('Information that controls how passes are grouped together.'),
          ),
        ),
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
        heroImage: v.optional(
          v.pipe(
            ImageSchema,
            v.description(
              'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            ),
          ),
        ),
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
        infoModuleData: v.optional(
          v.pipe(InfoModuleDataSchema, v.description('Deprecated. Use textModulesData instead.')),
        ),
        linksModuleData: v.optional(
          v.pipe(
            LinksModuleDataSchema,
            v.description(
              'Links module data. If links module data is also defined on the class, both will be displayed.',
            ),
          ),
        ),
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
        passConstraints: v.optional(
          v.pipe(PassConstraintsSchema, v.description('Pass constraints for the object.')),
        ),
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
        purchaseDetails: v.optional(
          v.pipe(PurchaseDetailsSchema, v.description('Purchase details for this ticket.')),
        ),
        rotatingBarcode: v.optional(
          v.pipe(RotatingBarcodeSchema, v.description('The rotating barcode type and value.')),
        ),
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
        ticketLeg: v.optional(
          v.pipe(
            TicketLegSchema,
            v.description(
              'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            ),
          ),
        ),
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
        ticketRestrictions: v.optional(
          v.pipe(
            TicketRestrictionsSchema,
            v.description(
              'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
            ),
          ),
        ),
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
        validTimeInterval: v.optional(
          v.pipe(
            TimeIntervalSchema,
            v.description(
              "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            ),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Deprecated'))),
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObjectResourceIdAddMessage: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceId: v.string(),
        message: v.optional(MessageSchema),
      }),
    )
    .output(TransitObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
