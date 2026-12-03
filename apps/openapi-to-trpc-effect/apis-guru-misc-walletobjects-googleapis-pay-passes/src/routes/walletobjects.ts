import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          confirmationCodeLabel: Schema.optionalKey(
            Schema.Literals([
              'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
              'CONFIRMATION_CODE',
              'confirmationCode',
              'CONFIRMATION_NUMBER',
              'confirmationNumber',
              'ORDER_NUMBER',
              'orderNumber',
              'RESERVATION_NUMBER',
              'reservationNumber',
            ]).annotate({
              description:
                'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          customConfirmationCodeLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            }),
          ),
          customGateLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            }),
          ),
          customRowLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            }),
          ),
          customSeatLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            }),
          ),
          customSectionLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            }),
          ),
          dateTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description: 'The date & time information of the event.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          eventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            }),
          ),
          eventName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
            }),
          ),
          finePrint: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'The fine print, terms, or conditions of the ticket.',
            }),
          ),
          gateLabel: Schema.optionalKey(
            Schema.Literals([
              'GATE_LABEL_UNSPECIFIED',
              'GATE',
              'gate',
              'DOOR',
              'door',
              'ENTRANCE',
              'entrance',
            ]).annotate({
              description:
                'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo image of the ticket. This image is displayed in the card detail view of the app.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          rowLabel: Schema.optionalKey(
            Schema.Literals(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']).annotate({
              description:
                'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            }),
          ),
          seatLabel: Schema.optionalKey(
            Schema.Literals(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']).annotate({
              description:
                'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            }),
          ),
          sectionLabel: Schema.optionalKey(
            Schema.Literals([
              'SECTION_LABEL_UNSPECIFIED',
              'SECTION',
              'section',
              'THEATER',
              'theater',
            ]).annotate({
              description:
                'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          venue: Schema.optionalKey(
            EventVenueSchema.annotate({ description: 'Event venue details.' }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the event ticket.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          confirmationCodeLabel: Schema.optionalKey(
            Schema.Literals([
              'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
              'CONFIRMATION_CODE',
              'confirmationCode',
              'CONFIRMATION_NUMBER',
              'confirmationNumber',
              'ORDER_NUMBER',
              'orderNumber',
              'RESERVATION_NUMBER',
              'reservationNumber',
            ]).annotate({
              description:
                'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          customConfirmationCodeLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            }),
          ),
          customGateLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            }),
          ),
          customRowLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            }),
          ),
          customSeatLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            }),
          ),
          customSectionLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            }),
          ),
          dateTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description: 'The date & time information of the event.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          eventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            }),
          ),
          eventName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
            }),
          ),
          finePrint: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'The fine print, terms, or conditions of the ticket.',
            }),
          ),
          gateLabel: Schema.optionalKey(
            Schema.Literals([
              'GATE_LABEL_UNSPECIFIED',
              'GATE',
              'gate',
              'DOOR',
              'door',
              'ENTRANCE',
              'entrance',
            ]).annotate({
              description:
                'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo image of the ticket. This image is displayed in the card detail view of the app.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          rowLabel: Schema.optionalKey(
            Schema.Literals(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']).annotate({
              description:
                'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            }),
          ),
          seatLabel: Schema.optionalKey(
            Schema.Literals(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']).annotate({
              description:
                'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            }),
          ),
          sectionLabel: Schema.optionalKey(
            Schema.Literals([
              'SECTION_LABEL_UNSPECIFIED',
              'SECTION',
              'section',
              'THEATER',
              'theater',
            ]).annotate({
              description:
                'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          venue: Schema.optionalKey(
            EventVenueSchema.annotate({ description: 'Event venue details.' }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the event ticket.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          confirmationCodeLabel: Schema.optionalKey(
            Schema.Literals([
              'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
              'CONFIRMATION_CODE',
              'confirmationCode',
              'CONFIRMATION_NUMBER',
              'confirmationNumber',
              'ORDER_NUMBER',
              'orderNumber',
              'RESERVATION_NUMBER',
              'reservationNumber',
            ]).annotate({
              description:
                'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          customConfirmationCodeLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
            }),
          ),
          customGateLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            }),
          ),
          customRowLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            }),
          ),
          customSeatLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            }),
          ),
          customSectionLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            }),
          ),
          dateTime: Schema.optionalKey(
            EventDateTimeSchema.annotate({
              description: 'The date & time information of the event.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          eventId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
            }),
          ),
          eventName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
            }),
          ),
          finePrint: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'The fine print, terms, or conditions of the ticket.',
            }),
          ),
          gateLabel: Schema.optionalKey(
            Schema.Literals([
              'GATE_LABEL_UNSPECIFIED',
              'GATE',
              'gate',
              'DOOR',
              'door',
              'ENTRANCE',
              'entrance',
            ]).annotate({
              description:
                'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo image of the ticket. This image is displayed in the card detail view of the app.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          rowLabel: Schema.optionalKey(
            Schema.Literals(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']).annotate({
              description:
                'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
            }),
          ),
          seatLabel: Schema.optionalKey(
            Schema.Literals(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']).annotate({
              description:
                'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
            }),
          ),
          sectionLabel: Schema.optionalKey(
            Schema.Literals([
              'SECTION_LABEL_UNSPECIFIED',
              'SECTION',
              'section',
              'THEATER',
              'theater',
            ]).annotate({
              description:
                'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          venue: Schema.optionalKey(
            EventVenueSchema.annotate({ description: 'Event venue details.' }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the event ticket.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClassResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketClassAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            EventTicketClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          faceValue: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            }),
          ),
          linkedOfferIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          reservationInfo: Schema.optionalKey(
            EventReservationInfoSchema.annotate({
              description:
                'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
            }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          seatInfo: Schema.optionalKey(
            EventSeatSchema.annotate({ description: 'Seating details for this ticket.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          ticketHolderName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            }),
          ),
          ticketNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            }),
          ),
          ticketType: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            EventTicketClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          faceValue: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            }),
          ),
          linkedOfferIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          reservationInfo: Schema.optionalKey(
            EventReservationInfoSchema.annotate({
              description:
                'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
            }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          seatInfo: Schema.optionalKey(
            EventSeatSchema.annotate({ description: 'Seating details for this ticket.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          ticketHolderName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            }),
          ),
          ticketNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            }),
          ),
          ticketType: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            EventTicketClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          faceValue: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
            }),
          ),
          linkedOfferIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          reservationInfo: Schema.optionalKey(
            EventReservationInfoSchema.annotate({
              description:
                'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
            }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          seatInfo: Schema.optionalKey(
            EventSeatSchema.annotate({ description: 'Seating details for this ticket.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          ticketHolderName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
            }),
          ),
          ticketNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
            }),
          ),
          ticketType: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          linkedOfferObjectIds: Schema.optionalKey(
            ModifyLinkedOfferObjectsSchema.annotate({
              description: 'The linked offer object ids to add or remove from the object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTicketObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          boardingAndSeatingPolicy: Schema.optionalKey(
            BoardingAndSeatingPolicySchema.annotate({
              description:
                'Policies for boarding and seating. These will inform which labels will be shown to users.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          destination: Schema.optionalKey(
            AirportInfoSchema.annotate({ description: 'Required. Destination airport.' }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          flightHeader: Schema.optionalKey(
            FlightHeaderSchema.annotate({
              description: 'Required. Information about the flight carrier and number.',
            }),
          ),
          flightStatus: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            }),
          ),
          languageOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localBoardingDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localEstimatedOrActualArrivalDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localEstimatedOrActualDepartureDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localGateClosingDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            }),
          ),
          localScheduledArrivalDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localScheduledDepartureDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          origin: Schema.optionalKey(
            AirportInfoSchema.annotate({ description: 'Required. Origin airport.' }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the boarding pass.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          boardingAndSeatingPolicy: Schema.optionalKey(
            BoardingAndSeatingPolicySchema.annotate({
              description:
                'Policies for boarding and seating. These will inform which labels will be shown to users.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          destination: Schema.optionalKey(
            AirportInfoSchema.annotate({ description: 'Required. Destination airport.' }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          flightHeader: Schema.optionalKey(
            FlightHeaderSchema.annotate({
              description: 'Required. Information about the flight carrier and number.',
            }),
          ),
          flightStatus: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            }),
          ),
          languageOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localBoardingDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localEstimatedOrActualArrivalDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localEstimatedOrActualDepartureDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localGateClosingDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            }),
          ),
          localScheduledArrivalDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localScheduledDepartureDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          origin: Schema.optionalKey(
            AirportInfoSchema.annotate({ description: 'Required. Origin airport.' }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the boarding pass.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          boardingAndSeatingPolicy: Schema.optionalKey(
            BoardingAndSeatingPolicySchema.annotate({
              description:
                'Policies for boarding and seating. These will inform which labels will be shown to users.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          destination: Schema.optionalKey(
            AirportInfoSchema.annotate({ description: 'Required. Destination airport.' }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          flightHeader: Schema.optionalKey(
            FlightHeaderSchema.annotate({
              description: 'Required. Information about the flight carrier and number.',
            }),
          ),
          flightStatus: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
            }),
          ),
          languageOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localBoardingDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localEstimatedOrActualArrivalDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localEstimatedOrActualDepartureDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localGateClosingDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            }),
          ),
          localScheduledArrivalDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
            }),
          ),
          localScheduledDepartureDateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          origin: Schema.optionalKey(
            AirportInfoSchema.annotate({ description: 'Required. Origin airport.' }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the boarding pass.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClassResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightClassAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          boardingAndSeatingInfo: Schema.optionalKey(
            BoardingAndSeatingInfoSchema.annotate({
              description: 'Passenger specific information about boarding and seating.',
            }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            FlightClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          passengerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            }),
          ),
          reservationInfo: Schema.optionalKey(
            ReservationInfoSchema.annotate({
              description: 'Required. Information about flight reservation.',
            }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          securityProgramLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description: 'An image for the security program that applies to the passenger.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          boardingAndSeatingInfo: Schema.optionalKey(
            BoardingAndSeatingInfoSchema.annotate({
              description: 'Passenger specific information about boarding and seating.',
            }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            FlightClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          passengerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            }),
          ),
          reservationInfo: Schema.optionalKey(
            ReservationInfoSchema.annotate({
              description: 'Required. Information about flight reservation.',
            }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          securityProgramLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description: 'An image for the security program that applies to the passenger.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          boardingAndSeatingInfo: Schema.optionalKey(
            BoardingAndSeatingInfoSchema.annotate({
              description: 'Passenger specific information about boarding and seating.',
            }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            FlightClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          passengerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
            }),
          ),
          reservationInfo: Schema.optionalKey(
            ReservationInfoSchema.annotate({
              description: 'Required. Information about flight reservation.',
            }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          securityProgramLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description: 'An image for the security program that applies to the passenger.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObjectResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlightObjectAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the generic pass.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the generic pass.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the generic pass.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description:
                'Information about the partner app link. The maximum number of these fields displayed is 10.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({
              description:
                'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
            }),
          ),
          cardTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
            }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            }),
          ),
          genericType: Schema.optionalKey(
            Schema.Literal('GENERIC_TYPE_UNSPECIFIED').annotate({
              description: 'Specify which `GenericType` the card belongs to. Deprecated.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          header: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
            }),
          ),
          notifications: Schema.optionalKey(
            NotificationsSchema.annotate({
              description: 'The notification settings that are enabled for this object.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({
              description: 'The rotating barcode settings/details.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
            }),
          ),
          subheader: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description:
                'Information about the partner app link. The maximum number of these fields displayed is 10.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({
              description:
                'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
            }),
          ),
          cardTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
            }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            }),
          ),
          genericType: Schema.optionalKey(
            Schema.Literal('GENERIC_TYPE_UNSPECIFIED').annotate({
              description: 'Specify which `GenericType` the card belongs to. Deprecated.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          header: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
            }),
          ),
          notifications: Schema.optionalKey(
            NotificationsSchema.annotate({
              description: 'The notification settings that are enabled for this object.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({
              description: 'The rotating barcode settings/details.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
            }),
          ),
          subheader: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description:
                'Information about the partner app link. The maximum number of these fields displayed is 10.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({
              description:
                'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
            }),
          ),
          cardTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
            }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
            }),
          ),
          genericType: Schema.optionalKey(
            Schema.Literal('GENERIC_TYPE_UNSPECIFIED').annotate({
              description: 'Specify which `GenericType` the card belongs to. Deprecated.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          header: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
            }),
          ),
          notifications: Schema.optionalKey(
            NotificationsSchema.annotate({
              description: 'The notification settings that are enabled for this object.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({
              description: 'The rotating barcode settings/details.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
            }),
          ),
          subheader: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          allowBarcodeRedemption: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          cardNumberLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for the card number, such as "Card Number".',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          eventNumberLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for event number, such as "Target Event #".',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedCardNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the card_number_label.',
            }),
          ),
          localizedEventNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the event_number_label.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedMerchantName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedPinLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the pin_label.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          merchantName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          pinLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for the PIN, such as "4-digit PIN".',
            }),
          ),
          programLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the gift card.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowBarcodeRedemption: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          cardNumberLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for the card number, such as "Card Number".',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          eventNumberLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for event number, such as "Target Event #".',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedCardNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the card_number_label.',
            }),
          ),
          localizedEventNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the event_number_label.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedMerchantName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedPinLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the pin_label.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          merchantName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          pinLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for the PIN, such as "4-digit PIN".',
            }),
          ),
          programLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the gift card.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowBarcodeRedemption: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          cardNumberLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for the card number, such as "Card Number".',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          eventNumberLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for event number, such as "Target Event #".',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedCardNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the card_number_label.',
            }),
          ),
          localizedEventNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the event_number_label.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedMerchantName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedPinLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the pin_label.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          merchantName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          pinLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label to display for the PIN, such as "4-digit PIN".',
            }),
          ),
          programLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the gift card.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClassResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardClassAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          balance: Schema.optionalKey(
            MoneySchema.annotate({ description: "The card's monetary balance." }),
          ),
          balanceUpdateTime: Schema.optionalKey(
            DateTimeSchema.annotate({
              description:
                'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          cardNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "Required. The card's number." }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            GiftCardClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          eventNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: "The card's event number, an optional field used by some gift cards.",
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          pin: Schema.optionalKey(Schema.String.annotate({ description: "The card's PIN." })),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          balance: Schema.optionalKey(
            MoneySchema.annotate({ description: "The card's monetary balance." }),
          ),
          balanceUpdateTime: Schema.optionalKey(
            DateTimeSchema.annotate({
              description:
                'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          cardNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "Required. The card's number." }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            GiftCardClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          eventNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: "The card's event number, an optional field used by some gift cards.",
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          pin: Schema.optionalKey(Schema.String.annotate({ description: "The card's PIN." })),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          balance: Schema.optionalKey(
            MoneySchema.annotate({ description: "The card's monetary balance." }),
          ),
          balanceUpdateTime: Schema.optionalKey(
            DateTimeSchema.annotate({
              description:
                'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          cardNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "Required. The card's number." }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            GiftCardClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          eventNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: "The card's event number, an optional field used by some gift cards.",
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          pin: Schema.optionalKey(Schema.String.annotate({ description: "The card's PIN." })),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObjectResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GiftCardObjectAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1Issuer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssuerListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Issuer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          contactInfo: Schema.optionalKey(
            IssuerContactInfoSchema.annotate({ description: 'Issuer contact information.' }),
          ),
          homepageUrl: Schema.optionalKey(
            Schema.String.annotate({ description: "URL for the issuer's home page." }),
          ),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account name of the issuer.' }),
          ),
          smartTapMerchantData: Schema.optionalKey(
            SmartTapMerchantDataSchema.annotate({
              description:
                'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssuerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssuerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          contactInfo: Schema.optionalKey(
            IssuerContactInfoSchema.annotate({ description: 'Issuer contact information.' }),
          ),
          homepageUrl: Schema.optionalKey(
            Schema.String.annotate({ description: "URL for the issuer's home page." }),
          ),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account name of the issuer.' }),
          ),
          smartTapMerchantData: Schema.optionalKey(
            SmartTapMerchantDataSchema.annotate({
              description:
                'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssuerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          contactInfo: Schema.optionalKey(
            IssuerContactInfoSchema.annotate({ description: 'Issuer contact information.' }),
          ),
          homepageUrl: Schema.optionalKey(
            Schema.String.annotate({ description: "URL for the issuer's home page." }),
          ),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account name of the issuer.' }),
          ),
          smartTapMerchantData: Schema.optionalKey(
            SmartTapMerchantDataSchema.annotate({
              description:
                'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssuerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Jwt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          jwt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JwtInsertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountIdLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          accountNameLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          discoverableProgram: Schema.optionalKey(
            DiscoverableProgramSchema.annotate({
              description:
                'Information about how the class may be discovered and instantiated from within the Google Pay app.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedAccountIdLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedAccountNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedProgramName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedRewardsTier: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedRewardsTierLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedSecondaryRewardsTier: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the secondary_rewards_tier.',
            }),
          ),
          localizedSecondaryRewardsTierLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the secondary_rewards_tier_label.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          programLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
            }),
          ),
          programName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          rewardsTier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          rewardsTierLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          secondaryRewardsTier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary rewards tier, such as "Gold" or "Platinum."',
            }),
          ),
          secondaryRewardsTierLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary rewards tier label, such as "Rewards Tier."',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the loyalty card.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          accountIdLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          accountNameLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          discoverableProgram: Schema.optionalKey(
            DiscoverableProgramSchema.annotate({
              description:
                'Information about how the class may be discovered and instantiated from within the Google Pay app.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedAccountIdLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedAccountNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedProgramName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedRewardsTier: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedRewardsTierLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedSecondaryRewardsTier: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the secondary_rewards_tier.',
            }),
          ),
          localizedSecondaryRewardsTierLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the secondary_rewards_tier_label.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          programLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
            }),
          ),
          programName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          rewardsTier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          rewardsTierLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          secondaryRewardsTier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary rewards tier, such as "Gold" or "Platinum."',
            }),
          ),
          secondaryRewardsTierLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary rewards tier label, such as "Rewards Tier."',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the loyalty card.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          accountIdLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          accountNameLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          discoverableProgram: Schema.optionalKey(
            DiscoverableProgramSchema.annotate({
              description:
                'Information about how the class may be discovered and instantiated from within the Google Pay app.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedAccountIdLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedAccountNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedProgramName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedRewardsTier: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedRewardsTierLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedSecondaryRewardsTier: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the secondary_rewards_tier.',
            }),
          ),
          localizedSecondaryRewardsTierLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the secondary_rewards_tier_label.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          programLogo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
            }),
          ),
          programName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          rewardsTier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          rewardsTierLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          secondaryRewardsTier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary rewards tier, such as "Gold" or "Platinum."',
            }),
          ),
          secondaryRewardsTierLabel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary rewards tier label, such as "Rewards Tier."',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the loyalty card.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClassResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyClassAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The loyalty account identifier. Recommended maximum length is 20 characters.',
            }),
          ),
          accountName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            LoyaltyClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            }),
          ),
          linkedOfferIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          loyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description: 'The loyalty reward points label, balance, and type.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          secondaryLoyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description:
                'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The loyalty account identifier. Recommended maximum length is 20 characters.',
            }),
          ),
          accountName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            LoyaltyClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            }),
          ),
          linkedOfferIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          loyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description: 'The loyalty reward points label, balance, and type.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          secondaryLoyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description:
                'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The loyalty account identifier. Recommended maximum length is 20 characters.',
            }),
          ),
          accountName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            LoyaltyClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
            }),
          ),
          linkedOfferIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          loyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description: 'The loyalty reward points label, balance, and type.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          secondaryLoyaltyPoints: Schema.optionalKey(
            LoyaltyPointsSchema.annotate({
              description:
                'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
            }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          linkedOfferObjectIds: Schema.optionalKey(
            ModifyLinkedOfferObjectsSchema.annotate({
              description: 'The linked offer object ids to add or remove from the object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoyaltyObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          details: Schema.optionalKey(
            Schema.String.annotate({ description: 'The details of the offer.' }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          finePrint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            }),
          ),
          helpUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedDetails: Schema.optionalKey(
            LocalizedStringSchema.annotate({ description: 'Translated strings for the details.' }),
          ),
          localizedFinePrint: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the fine_print.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedProvider: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedShortTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the short title. Recommended maximum length is 20 characters.',
            }),
          ),
          localizedTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          redemptionChannel: Schema.optionalKey(
            Schema.Literals([
              'REDEMPTION_CHANNEL_UNSPECIFIED',
              'INSTORE',
              'instore',
              'ONLINE',
              'online',
              'BOTH',
              'both',
              'TEMPORARY_PRICE_REDUCTION',
              'temporaryPriceReduction',
            ]).annotate({
              description: 'Required. The redemption channels applicable to this offer.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          shortTitle: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          titleImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The title image of the offer. This image is displayed in both the details and list views of the app.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the offer.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          details: Schema.optionalKey(
            Schema.String.annotate({ description: 'The details of the offer.' }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          finePrint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            }),
          ),
          helpUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedDetails: Schema.optionalKey(
            LocalizedStringSchema.annotate({ description: 'Translated strings for the details.' }),
          ),
          localizedFinePrint: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the fine_print.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedProvider: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedShortTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the short title. Recommended maximum length is 20 characters.',
            }),
          ),
          localizedTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          redemptionChannel: Schema.optionalKey(
            Schema.Literals([
              'REDEMPTION_CHANNEL_UNSPECIFIED',
              'INSTORE',
              'instore',
              'ONLINE',
              'online',
              'BOTH',
              'both',
              'TEMPORARY_PRICE_REDUCTION',
              'temporaryPriceReduction',
            ]).annotate({
              description: 'Required. The redemption channels applicable to this offer.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          shortTitle: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          titleImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The title image of the offer. This image is displayed in both the details and list views of the app.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the offer.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          details: Schema.optionalKey(
            Schema.String.annotate({ description: 'The details of the offer.' }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          finePrint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
            }),
          ),
          helpUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedDetails: Schema.optionalKey(
            LocalizedStringSchema.annotate({ description: 'Translated strings for the details.' }),
          ),
          localizedFinePrint: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description: 'Translated strings for the fine_print.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedProvider: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          localizedShortTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the short title. Recommended maximum length is 20 characters.',
            }),
          ),
          localizedTitle: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          redemptionChannel: Schema.optionalKey(
            Schema.Literals([
              'REDEMPTION_CHANNEL_UNSPECIFIED',
              'INSTORE',
              'instore',
              'ONLINE',
              'online',
              'BOTH',
              'both',
              'TEMPORARY_PRICE_REDUCTION',
              'temporaryPriceReduction',
            ]).annotate({
              description: 'Required. The redemption channels applicable to this offer.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          shortTitle: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          titleImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The title image of the offer. This image is displayed in both the details and list views of the app.',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the offer.' }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClassResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferClassAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            OfferClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            OfferClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            OfferClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObjectResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfferObjectAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          issuerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the issuer the list of permissions refer to.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(PermissionSchema).annotate({
              description: 'The complete list of permissions for the issuer account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentUploadPrivateData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the issuer sending the data.' }),
          ),
          text: Schema.optionalKey(
            PrivateTextSchema.annotate({ description: 'Private text data of the user.' }),
          ),
          uri: Schema.optionalKey(
            PrivateUriSchema.annotate({ description: 'Private URIs of the user.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadPrivateDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadPrivateImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1SmartTap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
            }),
          ),
          infos: Schema.optionalKey(
            Schema.Array(IssuerToUserInfoSchema).annotate({
              description: 'Communication from merchant to user.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
            }),
          ),
          merchantId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Smart Tap merchant ID of who engaged in the Smart Tap interaction.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmartTapSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          issuerId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitClassListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          activationOptions: Schema.optionalKey(
            ActivationOptionsSchema.annotate({
              description: 'Activation options for an activatable ticket.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          customCarriageLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
            }),
          ),
          customCoachLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
            }),
          ),
          customConcessionCategoryLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
            }),
          ),
          customConfirmationCodeLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
            }),
          ),
          customDiscountMessageLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
            }),
          ),
          customFareClassLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
            }),
          ),
          customFareNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
            }),
          ),
          customOtherRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
            }),
          ),
          customPlatformLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
            }),
          ),
          customPurchaseFaceValueLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
            }),
          ),
          customPurchasePriceLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
            }),
          ),
          customPurchaseReceiptNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
            }),
          ),
          customRouteRestrictionsDetailsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
            }),
          ),
          customRouteRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
            }),
          ),
          customSeatLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
            }),
          ),
          customTicketNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
            }),
          ),
          customTimeRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
            }),
          ),
          customTransitTerminusNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
            }),
          ),
          customZoneLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
            }),
          ),
          enableSingleLegItinerary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          languageOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          transitOperatorName: Schema.optionalKey(
            LocalizedStringSchema.annotate({ description: 'The name of the transit operator.' }),
          ),
          transitType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Required. The type of transit this class represents, such as "bus".',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the transit ticket.' }),
          ),
          watermark: Schema.optionalKey(
            ImageSchema.annotate({
              description: "Watermark image to display on the user's device.",
            }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          activationOptions: Schema.optionalKey(
            ActivationOptionsSchema.annotate({
              description: 'Activation options for an activatable ticket.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          customCarriageLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
            }),
          ),
          customCoachLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
            }),
          ),
          customConcessionCategoryLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
            }),
          ),
          customConfirmationCodeLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
            }),
          ),
          customDiscountMessageLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
            }),
          ),
          customFareClassLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
            }),
          ),
          customFareNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
            }),
          ),
          customOtherRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
            }),
          ),
          customPlatformLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
            }),
          ),
          customPurchaseFaceValueLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
            }),
          ),
          customPurchasePriceLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
            }),
          ),
          customPurchaseReceiptNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
            }),
          ),
          customRouteRestrictionsDetailsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
            }),
          ),
          customRouteRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
            }),
          ),
          customSeatLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
            }),
          ),
          customTicketNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
            }),
          ),
          customTimeRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
            }),
          ),
          customTransitTerminusNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
            }),
          ),
          customZoneLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
            }),
          ),
          enableSingleLegItinerary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          languageOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          transitOperatorName: Schema.optionalKey(
            LocalizedStringSchema.annotate({ description: 'The name of the transit operator.' }),
          ),
          transitType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Required. The type of transit this class represents, such as "bus".',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the transit ticket.' }),
          ),
          watermark: Schema.optionalKey(
            ImageSchema.annotate({
              description: "Watermark image to display on the user's device.",
            }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          activationOptions: Schema.optionalKey(
            ActivationOptionsSchema.annotate({
              description: 'Activation options for an activatable ticket.',
            }),
          ),
          allowMultipleUsersPerObject: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
            }),
          ),
          callbackOptions: Schema.optionalKey(
            CallbackOptionsSchema.annotate({
              description:
                'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
            }),
          ),
          classTemplateInfo: Schema.optionalKey(
            ClassTemplateInfoSchema.annotate({
              description:
                'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
            }),
          ),
          customCarriageLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
            }),
          ),
          customCoachLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
            }),
          ),
          customConcessionCategoryLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
            }),
          ),
          customConfirmationCodeLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
            }),
          ),
          customDiscountMessageLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
            }),
          ),
          customFareClassLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
            }),
          ),
          customFareNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
            }),
          ),
          customOtherRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
            }),
          ),
          customPlatformLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
            }),
          ),
          customPurchaseFaceValueLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
            }),
          ),
          customPurchasePriceLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
            }),
          ),
          customPurchaseReceiptNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
            }),
          ),
          customRouteRestrictionsDetailsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
            }),
          ),
          customRouteRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
            }),
          ),
          customSeatLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
            }),
          ),
          customTicketNumberLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
            }),
          ),
          customTimeRestrictionsLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
            }),
          ),
          customTransitTerminusNameLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
            }),
          ),
          customZoneLabel: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
            }),
          ),
          enableSingleLegItinerary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
            }),
          ),
          enableSmartTap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          homepageUri: Schema.optionalKey(
            UriSchema.annotate({
              description:
                "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          issuerName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          languageOverride: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the object, both will be displayed.',
            }),
          ),
          localizedIssuerName: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          logo: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
            Schema.Literals([
              'STATUS_UNSPECIFIED',
              'MULTIPLE_HOLDERS',
              'multipleHolders',
              'ONE_USER_ALL_DEVICES',
              'oneUserAllDevices',
              'ONE_USER_ONE_DEVICE',
              'oneUserOneDevice',
            ]).annotate({
              description:
                'Identifies whether multiple users and devices will save the same object referencing this class.',
            }),
          ),
          redemptionIssuers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
            }),
          ),
          review: Schema.optionalKey(
            ReviewSchema.annotate({
              description:
                'The review comments set by the platform when a class is marked `approved` or `rejected`.',
            }),
          ),
          reviewStatus: Schema.optionalKey(
            Schema.Literals([
              'REVIEW_STATUS_UNSPECIFIED',
              'UNDER_REVIEW',
              'underReview',
              'APPROVED',
              'approved',
              'REJECTED',
              'rejected',
              'DRAFT',
              'draft',
            ]).annotate({
              description:
                'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
            }),
          ),
          securityAnimation: Schema.optionalKey(
            SecurityAnimationSchema.annotate({
              description:
                'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          transitOperatorName: Schema.optionalKey(
            LocalizedStringSchema.annotate({ description: 'The name of the transit operator.' }),
          ),
          transitType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Required. The type of transit this class represents, such as "bus".',
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
          viewUnlockRequirement: Schema.optionalKey(
            Schema.Literals([
              'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
              'UNLOCK_NOT_REQUIRED',
              'UNLOCK_REQUIRED_TO_VIEW',
            ]).annotate({ description: 'View Unlock Requirement options for the transit ticket.' }),
          ),
          watermark: Schema.optionalKey(
            ImageSchema.annotate({
              description: "Watermark image to display on the user's device.",
            }),
          ),
          wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitClassSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClassResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitClassAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          classId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitObjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          activationStatus: Schema.optionalKey(
            ActivationStatusSchema.annotate({
              description:
                'The activation status for the object. Required if the class has `activationOptions` set.',
            }),
          ),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            TransitClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          concessionCategory: Schema.optionalKey(
            Schema.Literals([
              'CONCESSION_CATEGORY_UNSPECIFIED',
              'ADULT',
              'adult',
              'CHILD',
              'child',
              'SENIOR',
              'senior',
            ]).annotate({ description: 'The concession category for the ticket.' }),
          ),
          customConcessionCategory: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
            }),
          ),
          customTicketStatus: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
            }),
          ),
          deviceContext: Schema.optionalKey(
            DeviceContextSchema.annotate({
              description: 'Device context associated with the object.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          passengerNames: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            }),
          ),
          passengerType: Schema.optionalKey(
            Schema.Literals([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]).annotate({ description: 'The number of passengers.' }),
          ),
          purchaseDetails: Schema.optionalKey(
            PurchaseDetailsSchema.annotate({ description: 'Purchase details for this ticket.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          ticketLeg: Schema.optionalKey(
            TicketLegSchema.annotate({
              description:
                'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            }),
          ),
          ticketLegs: Schema.optionalKey(
            Schema.Array(TicketLegSchema).annotate({
              description:
                'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            }),
          ),
          ticketNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            }),
          ),
          ticketRestrictions: Schema.optionalKey(
            TicketRestrictionsSchema.annotate({
              description:
                'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
            }),
          ),
          ticketStatus: Schema.optionalKey(
            Schema.Literals([
              'TICKET_STATUS_UNSPECIFIED',
              'USED',
              'used',
              'REFUNDED',
              'refunded',
              'EXCHANGED',
              'exchanged',
            ]).annotate({
              description:
                'The status of the ticket. For states which affect display, use the `state` field instead.',
            }),
          ),
          tripId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            }),
          ),
          tripType: Schema.optionalKey(
            Schema.Literals([
              'TRIP_TYPE_UNSPECIFIED',
              'ROUND_TRIP',
              'roundTrip',
              'ONE_WAY',
              'oneWay',
            ]).annotate({
              description:
                'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          activationStatus: Schema.optionalKey(
            ActivationStatusSchema.annotate({
              description:
                'The activation status for the object. Required if the class has `activationOptions` set.',
            }),
          ),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            TransitClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          concessionCategory: Schema.optionalKey(
            Schema.Literals([
              'CONCESSION_CATEGORY_UNSPECIFIED',
              'ADULT',
              'adult',
              'CHILD',
              'child',
              'SENIOR',
              'senior',
            ]).annotate({ description: 'The concession category for the ticket.' }),
          ),
          customConcessionCategory: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
            }),
          ),
          customTicketStatus: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
            }),
          ),
          deviceContext: Schema.optionalKey(
            DeviceContextSchema.annotate({
              description: 'Device context associated with the object.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          passengerNames: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            }),
          ),
          passengerType: Schema.optionalKey(
            Schema.Literals([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]).annotate({ description: 'The number of passengers.' }),
          ),
          purchaseDetails: Schema.optionalKey(
            PurchaseDetailsSchema.annotate({ description: 'Purchase details for this ticket.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          ticketLeg: Schema.optionalKey(
            TicketLegSchema.annotate({
              description:
                'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            }),
          ),
          ticketLegs: Schema.optionalKey(
            Schema.Array(TicketLegSchema).annotate({
              description:
                'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            }),
          ),
          ticketNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            }),
          ),
          ticketRestrictions: Schema.optionalKey(
            TicketRestrictionsSchema.annotate({
              description:
                'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
            }),
          ),
          ticketStatus: Schema.optionalKey(
            Schema.Literals([
              'TICKET_STATUS_UNSPECIFIED',
              'USED',
              'used',
              'REFUNDED',
              'refunded',
              'EXCHANGED',
              'exchanged',
            ]).annotate({
              description:
                'The status of the ticket. For states which affect display, use the `state` field instead.',
            }),
          ),
          tripId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            }),
          ),
          tripType: Schema.optionalKey(
            Schema.Literals([
              'TRIP_TYPE_UNSPECIFIED',
              'ROUND_TRIP',
              'roundTrip',
              'ONE_WAY',
              'oneWay',
            ]).annotate({
              description:
                'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          activationStatus: Schema.optionalKey(
            ActivationStatusSchema.annotate({
              description:
                'The activation status for the object. Required if the class has `activationOptions` set.',
            }),
          ),
          appLinkData: Schema.optionalKey(
            AppLinkDataSchema.annotate({
              description: 'Optional information about the partner app link.',
            }),
          ),
          barcode: Schema.optionalKey(
            BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
          ),
          classId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
            }),
          ),
          classReference: Schema.optionalKey(
            TransitClassSchema.annotate({
              description:
                'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
            }),
          ),
          concessionCategory: Schema.optionalKey(
            Schema.Literals([
              'CONCESSION_CATEGORY_UNSPECIFIED',
              'ADULT',
              'adult',
              'CHILD',
              'child',
              'SENIOR',
              'senior',
            ]).annotate({ description: 'The concession category for the ticket.' }),
          ),
          customConcessionCategory: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
            }),
          ),
          customTicketStatus: Schema.optionalKey(
            LocalizedStringSchema.annotate({
              description:
                'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
            }),
          ),
          deviceContext: Schema.optionalKey(
            DeviceContextSchema.annotate({
              description: 'Device context associated with the object.',
            }),
          ),
          disableExpirationNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
            }),
          ),
          groupingInfo: Schema.optionalKey(
            GroupingInfoSchema.annotate({
              description: 'Information that controls how passes are grouped together.',
            }),
          ),
          hasLinkedDevice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
            }),
          ),
          hasUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if the object has users. This field is set by the platform.',
            }),
          ),
          heroImage: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
            }),
          ),
          hexBackgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
            }),
          ),
          imageModulesData: Schema.optionalKey(
            Schema.Array(ImageModuleDataSchema).annotate({
              description:
                'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
            }),
          ),
          infoModuleData: Schema.optionalKey(
            InfoModuleDataSchema.annotate({
              description: 'Deprecated. Use textModulesData instead.',
            }),
          ),
          linksModuleData: Schema.optionalKey(
            LinksModuleDataSchema.annotate({
              description:
                'Links module data. If links module data is also defined on the class, both will be displayed.',
            }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(LatLongPointSchema).annotate({
              description:
                'Note: This field is currently not supported to trigger geo notifications.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({
              description:
                'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
            }),
          ),
          passConstraints: Schema.optionalKey(
            PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
          ),
          passengerNames: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
            }),
          ),
          passengerType: Schema.optionalKey(
            Schema.Literals([
              'PASSENGER_TYPE_UNSPECIFIED',
              'SINGLE_PASSENGER',
              'singlePassenger',
              'MULTIPLE_PASSENGERS',
              'multiplePassengers',
            ]).annotate({ description: 'The number of passengers.' }),
          ),
          purchaseDetails: Schema.optionalKey(
            PurchaseDetailsSchema.annotate({ description: 'Purchase details for this ticket.' }),
          ),
          rotatingBarcode: Schema.optionalKey(
            RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
          ),
          smartTapRedemptionValue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'ACTIVE',
              'active',
              'COMPLETED',
              'completed',
              'EXPIRED',
              'expired',
              'INACTIVE',
              'inactive',
            ]).annotate({
              description:
                'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
            }),
          ),
          textModulesData: Schema.optionalKey(
            Schema.Array(TextModuleDataSchema).annotate({
              description:
                'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
            }),
          ),
          ticketLeg: Schema.optionalKey(
            TicketLegSchema.annotate({
              description:
                'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            }),
          ),
          ticketLegs: Schema.optionalKey(
            Schema.Array(TicketLegSchema).annotate({
              description:
                'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
            }),
          ),
          ticketNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
            }),
          ),
          ticketRestrictions: Schema.optionalKey(
            TicketRestrictionsSchema.annotate({
              description:
                'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
            }),
          ),
          ticketStatus: Schema.optionalKey(
            Schema.Literals([
              'TICKET_STATUS_UNSPECIFIED',
              'USED',
              'used',
              'REFUNDED',
              'refunded',
              'EXCHANGED',
              'exchanged',
            ]).annotate({
              description:
                'The status of the ticket. For states which affect display, use the `state` field instead.',
            }),
          ),
          tripId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
            }),
          ),
          tripType: Schema.optionalKey(
            Schema.Literals([
              'TRIP_TYPE_UNSPECIFIED',
              'ROUND_TRIP',
              'roundTrip',
              'ONE_WAY',
              'oneWay',
            ]).annotate({
              description:
                'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
            }),
          ),
          validTimeInterval: Schema.optionalKey(
            TimeIntervalSchema.annotate({
              description:
                "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
            }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObjectResourceIdAddMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceId: Schema.String,
          message: Schema.optionalKey(MessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitObjectAddMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
