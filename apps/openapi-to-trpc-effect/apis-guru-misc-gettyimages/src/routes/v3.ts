import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddBoardAssetsResultSchema,
  AffiliateImageSearchResponseSchema,
  AffiliateSearchStyleSchema,
  AffiliateVideoSearchResponseSchema,
  AgeOfPeopleFilterTypeSchema,
  ArtistsImageSearchFieldValuesSchema,
  ArtistsVideoSearchFieldValuesSchema,
  AssetChangesSchema,
  AssetDownloadHistoryResultsSchema,
  AssetLicensingResponseSchema,
  AssetUsageSchema,
  AssociatedVideoDetailFieldValuesSchema,
  BlendedImageSortOrderSchema,
  BoardAssetSchema,
  BoardCreatedSchema,
  BoardDetailSchema,
  BoardInfoSchema,
  BoardListSchema,
  BoardRelationshipSchema,
  BoardSortOrderSchema,
  ChannelSchema,
  CollectionsFilterTypeSchema,
  CollectionsListSchema,
  CommentCreatedSchema,
  CommentsListSchema,
  CompositionsFilterTypeSchema,
  CountriesListSchema,
  CreateImageSearchFacetsFieldsSchema,
  CreateVideoSearchFacetsFieldsSchema,
  CreativeImageSearchResultsSchema,
  CreativeImageSortOrderSchema,
  CreativeImagesFieldValuesSchema,
  CreativeVideoSearchResultsSchema,
  CreativeVideoSortOrderSchema,
  CreativeVideosFieldValuesSchema,
  CustomerInfoResponseSchema,
  DownloadFileTypeSchema,
  EditorialGraphicalStyleSchema,
  EditorialImageSearchFacetsFieldsSchema,
  EditorialImageSearchResultsSchema,
  EditorialImagesFieldValuesSchema,
  EditorialSegmentContractSchema,
  EditorialVideoSearchFacetsFieldsSchema,
  EditorialVideoSearchResultsSchema,
  EditorialVideoTypeSchema,
  EditorialVideosFieldValuesSchema,
  EthnicityFilterTypeSchema,
  EventDetailFieldValuesSchema,
  EventFieldValuesSchema,
  EventSearchSortOrderSchema,
  EventsSearchResultSchema,
  ExtendedLicensesSchema,
  GetDownloadsResponseSchema,
  GetSendEventsResponseSchema,
  GraphicalStyleSchema,
  GraphicalStylesFilterTypeSchema,
  ImageDetailFieldValuesSchema,
  ImageOrientationRequestSchema,
  ImageSearchItemSearchResultsSchema,
  ImageTechniquesFilterTypeSchema,
  ImagesDetailResultsSchema,
  ImagesFieldValuesSchema,
  LicenseModelVideoRequestSchema,
  NumberOfPeopleFilterTypeSchema,
  OrderDetailSchema,
  PreviousAssetPurchasesSchema,
  ProductFieldValuesSchema,
  ProductTypeForDownloadsSchema,
  ProductsResultSchema,
  ReleaseStatusSchema,
  ReportUsageBatchResponseSchema,
  SearchByImageResourceResultsSchema,
  SearchFileTypeSchema,
  SortOrderSchema,
  TeeShirtSizeSchema,
  VideoAspectRatioFilterTypeSchema,
  VideoDetailFieldValuesSchema,
  VideoFormatsRequestSchema,
  VideoFrameRatesSchema,
  VideoOrientationRequestSchema,
  ViewpointsFilterTypeSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3AffiliatesSearchImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phrase: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Search images using a search phrase.',
            }),
          ),
          style: Schema.optionalKey(AffiliateSearchStyleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AffiliateImageSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AffiliatesSearchVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ phrase: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AffiliateVideoSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ArtistsImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artist_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of artist for desired images',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ArtistsImageSearchFieldValuesSchema)).annotate({
              description:
                'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default page is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description:
                'Specifies page size. Default page_size is 10, maximum page_size is 100.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ArtistsVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artist_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of artist for desired images',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ArtistsVideoSearchFieldValuesSchema)).annotate({
              description:
                'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default page is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description:
                'Specifies page size. Default page_size is 10, maximum page_size is 100.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3AssetChangesChangeSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
            }),
          ),
          batch_size: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetChangesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3AssetChangesChangeSetsChangeSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'change-set-id': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AssetChangesChannels: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3AssetLicensingAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.NullOr(Schema.String).annotate({
            description: 'Getty Images assetId - examples 520621493, 112301284',
          }),
          extended_licenses: Schema.Array(ExtendedLicensesSchema),
          use_team_credits: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Defaults to false.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetLicensingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AssetManagementAssetsSendEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_offset: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
            }),
          ),
          event_count: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Specifies the number of events to return. Default is 50, maximum value is 100.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSendEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Boards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Request results starting at a page number (default is 1).' }),
          board_relationship: Schema.optionalKey(BoardRelationshipSchema),
          sort_order: Schema.optionalKey(BoardSortOrderSchema),
          pageSize: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Request number of boards to return in each page. (default is 30).',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Boards: t.procedure
    .input(Schema.toStandardSchemaV1(BoardInfoSchema))
    .output(Schema.toStandardSchemaV1(BoardCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BoardsBoardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Retrieve details for a specific board.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BoardDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to update.',
          }),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to delete.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to add assets to.',
          }),
          body: Schema.NullOr(Schema.Array(BoardAssetSchema)).annotate({
            description: 'List assets to add to the board.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddBoardAssetsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to remove assets from.',
          }),
          asset_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'List the assets to be removed from the board.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to add an asset to.',
          }),
          asset_id: Schema.NullOr(Schema.String).annotate({
            description:
              "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to remove an asset from.',
          }),
          asset_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the asset to remove from the board.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BoardsBoardIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to retrieve comments from.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BoardsBoardIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board to add a comment to.',
          }),
          text: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          board_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the board containing the comment to delete.',
          }),
          comment_id: Schema.NullOr(Schema.String).annotate({
            description: 'Specify the comment to delete.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Collections: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Countries: t.procedure.output(Schema.toStandardSchemaV1(CountriesListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3CustomersCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(CustomerInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Downloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_from: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
            }),
          ),
          date_to: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
            }),
          ),
          use_time: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
            },
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
          product_type: Schema.optionalKey(ProductTypeForDownloadsSchema),
          company_downloads: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDownloadsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DownloadsImagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description:
              '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
          }),
          auto_download: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
          }),
          file_type: Schema.optionalKey(DownloadFileTypeSchema),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
            }),
          ),
          product_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            }),
          ),
          product_type: Schema.optionalKey(ProductTypeForDownloadsSchema),
          use_team_credits: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
            }),
          download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
          project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DownloadsVideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description:
              '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
          }),
          auto_download: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
          }),
          size: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specifies the size to be downloaded.',
            }),
          ),
          product_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            }),
          ),
          product_type: Schema.optionalKey(ProductTypeForDownloadsSchema),
          use_team_credits: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
            }),
          ),
          download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
          project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description: 'A comma separated list of event ids.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EventDetailFieldValuesSchema)).annotate({
              description: 'A comma separated list of fields to return in the response.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3EventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'An event id.' }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EventDetailFieldValuesSchema)).annotate({
              description: 'A comma separated list of fields to return in the response.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Images: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageDetailFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagesDetailResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'An image id. For more than one image please use the /v3/images endpoint.',
          }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageDetailFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImagesDetailResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdDownloadhistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({ description: 'An image id.' }),
          company_downloads: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetDownloadHistoryResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdSameSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Identifies an existing image',
          }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImagesFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSearchItemSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Identifies an existing image',
          }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImagesFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSearchItemSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()).annotate({ description: 'An order id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ProductFieldValuesSchema)).annotate({
              description:
                'Comma separated list of fields. Allows product download requirements to be returned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PurchasedAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_to: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(75)))
            .annotate({
              description: 'Specifies page size. Default is 75, maximum page_size is 100.',
            }),
          date_from: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            }),
          ),
          company_purchases: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreviousAssetPurchasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SearchByImageUploadsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'file-name': Schema.NullOr(Schema.String).annotate({ description: '' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          editorial_segment: Schema.optionalKey(EditorialSegmentContractSchema),
          date_from: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            }),
          ),
          date_to: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EventFieldValuesSchema)).annotate({
              description: "Specifies fields to return. Default set is 'id','name','start_date'.",
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Request results starting at a page number (default is 1, maximum is 50).',
            }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
            }),
          phrase: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'Filters to events related to this phrase' }),
          sort_order: Schema.optionalKey(EventSearchSortOrderSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventsSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          age_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AgeOfPeopleFilterTypeSchema)).annotate({
              description: 'Filter based on the age of individuals in an image.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search for images by specific artists (free-text, comma-separated list of artists).',
            }),
          ),
          collection_codes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            }),
          ),
          collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
            }),
          ),
          compositions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CompositionsFilterTypeSchema)).annotate({
              description: 'Filter based on image composition.',
            }),
          ),
          download_product: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
          embed_content_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Restrict search results to embeddable images. The default is false.',
          }),
          event_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description: 'Filter based on specific events',
            }),
          ),
          ethnicity: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EthnicityFilterTypeSchema)).annotate({
              description:
                'Filter search results based on the ethnicity of individuals in an image.',
            }),
          ),
          exclude_nudity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Excludes images containing nudity. The default is false.' }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImagesFieldValuesSchema)).annotate({
              description: "Specifies fields to return. Defaults to 'summary_set'.",
            }),
          ),
          file_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SearchFileTypeSchema)).annotate({
              description: 'Return only images having a specific file type.',
            }),
          ),
          graphical_styles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(GraphicalStyleSchema)).annotate({
              description: 'Filter based on graphical style of the image.',
            }),
          ),
          graphical_styles_filter_type: Schema.optionalKey(GraphicalStylesFilterTypeSchema),
          include_related_searches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          }),
          keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            }),
          ),
          minimum_size: Schema.optionalKey(TeeShirtSizeSchema),
          number_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(NumberOfPeopleFilterTypeSchema)).annotate({
              description: 'Filter based on the number of people in the image.',
            }),
          ),
          orientations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageOrientationRequestSchema)).annotate({
              description: 'Return only images with selected aspect ratios.',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Request results starting at a page number (default is 1).' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
            }),
          phrase: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Search images using a search phrase.',
            }),
          ),
          sort_order: Schema.optionalKey(BlendedImageSortOrderSchema),
          specific_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Return only images associated with specific people (using a comma-delimited list).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageSearchItemSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesCreative: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          age_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AgeOfPeopleFilterTypeSchema)).annotate({
              description: 'Filter based on the age of individuals in an image.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search for images by specific artists (free-text, comma-separated list of artists).',
            }),
          ),
          collection_codes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            }),
          ),
          collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
            }),
          ),
          compositions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CompositionsFilterTypeSchema)).annotate({
              description: 'Filter based on image composition.',
            }),
          ),
          download_product: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
          embed_content_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Restrict search results to embeddable images. The default is false.',
          }),
          ethnicity: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EthnicityFilterTypeSchema)).annotate({
              description:
                'Filter search results based on the ethnicity of individuals in an image.',
            }),
          ),
          exclude_keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
            }),
          ),
          exclude_nudity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Excludes images containing nudity. The default is false.' }),
          exclude_editorial_use_only: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreativeImagesFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
          file_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SearchFileTypeSchema)).annotate({
              description: 'Return only images having a specific file type.',
            }),
          ),
          graphical_styles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(GraphicalStyleSchema)).annotate({
              description: 'Filter based on graphical style of the image.',
            }),
          ),
          graphical_styles_filter_type: Schema.optionalKey(GraphicalStylesFilterTypeSchema),
          include_related_searches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          }),
          keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            }),
          ),
          minimum_size: Schema.optionalKey(TeeShirtSizeSchema),
          number_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(NumberOfPeopleFilterTypeSchema)).annotate({
              description: 'Filter based on the number of people in the image.',
            }),
          ),
          orientations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageOrientationRequestSchema)).annotate({
              description: 'Return only images with selected aspect ratios.',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Request results starting at a page number (default is 1).' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
            }),
          phrase: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'Search images using a search phrase.' }),
          safe_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          }),
          sort_order: Schema.optionalKey(CreativeImageSortOrderSchema),
          facet_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreateImageSearchFacetsFieldsSchema)).annotate({
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
          ),
          include_facets: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether or not to include facets in the result set. Default is "false".',
            }),
          ),
          facet_max_count: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Specifies the maximum number of facets to return per type. Default is 300.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeImageSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesCreativeByImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specifies the Getty image id to use in the search.',
            }),
          ),
          exclude_editorial_use_only: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            }),
          ),
          facet_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreateImageSearchFacetsFieldsSchema)).annotate({
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            }),
          ),
          facet_max_count: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Specifies the maximum number of facets to return per type. Default is 300.',
            }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreativeImagesFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
          image_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specifies the location of the image to use in the search.',
            }),
          ),
          include_facets: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether or not to include facets in the result set. Default is "false".',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Request results starting at a page number (default is 1).' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
            }),
          product_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchByImageResourceResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesEditorial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          age_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AgeOfPeopleFilterTypeSchema)).annotate({
              description: 'Filter based on the age of individuals in an image.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search for images by specific artists (free-text, comma-separated list of artists).',
            }),
          ),
          collection_codes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
            }),
          ),
          collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
          compositions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CompositionsFilterTypeSchema)).annotate({
              description: 'Filter based on image composition.',
            }),
          ),
          date_from: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
            }),
          ),
          date_to: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
            }),
          ),
          download_product: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
          editorial_segments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialSegmentContractSchema)).annotate({
              description: 'Return only events with a matching editorial segment.',
            }),
          ),
          embed_content_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Restrict search results to embeddable images. The default is false.',
          }),
          ethnicity: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EthnicityFilterTypeSchema)).annotate({
              description:
                'Filter search results based on the ethnicity of individuals in an image.',
            }),
          ),
          event_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description: 'Filter based on specific events',
            }),
          ),
          exclude_keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialImagesFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
          ),
          file_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SearchFileTypeSchema)).annotate({
              description: 'Return only images having a specific file type.',
            }),
          ),
          graphical_styles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialGraphicalStyleSchema)).annotate({
              description: 'Filter based on graphical style of the image.',
            }),
          ),
          graphical_styles_filter_type: Schema.optionalKey(GraphicalStylesFilterTypeSchema),
          include_related_searches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          }),
          keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            }),
          ),
          minimum_size: Schema.optionalKey(TeeShirtSizeSchema),
          number_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(NumberOfPeopleFilterTypeSchema)).annotate({
              description: 'Filter based on the number of people in the image.',
            }),
          ),
          orientations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageOrientationRequestSchema)).annotate({
              description: 'Return only images with selected aspect ratios.',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Request results starting at a page number (default is 1).' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
            }),
          phrase: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Search images using a search phrase.',
            }),
          ),
          sort_order: Schema.optionalKey(SortOrderSchema),
          specific_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Return only images associated with specific people (using a comma-delimited list).',
            }),
          ),
          minimum_quality_rank: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
            }),
          ),
          facet_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialImageSearchFacetsFieldsSchema)).annotate({
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
          ),
          include_facets: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether or not to include facets in the result set. Default is "false".',
            }),
          ),
          facet_max_count: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Specifies the maximum number of facets to return per type. Default is 300.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialImageSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosCreative: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          age_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AgeOfPeopleFilterTypeSchema)).annotate({
              description: 'Provides filtering according to the age of individuals in a video.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search for videos by specific artists (free-text, comma-separated list of artists).',
            }),
          ),
          aspect_ratios: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoAspectRatioFilterTypeSchema)).annotate({
              description: 'Search for videos by specific aspect ratios.',
            }),
          ),
          collection_codes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Provides filtering by collection code.',
            }),
          ),
          collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
          compositions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CompositionsFilterTypeSchema)).annotate({
              description: 'Filter based on video composition.',
            }),
          ),
          download_product: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
          exclude_nudity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Excludes videos containing nudity. The default is false.' }),
          exclude_editorial_use_only: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            }),
          ),
          exclude_keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreativeVideosFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
          format_available: Schema.optionalKey(VideoFormatsRequestSchema),
          frame_rates: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoFrameRatesSchema)).annotate({
              description: 'Provides filtering by video frame rate (frames/second).',
            }),
          ),
          image_techniques: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTechniquesFilterTypeSchema)).annotate({
              description: 'Filter based on image technique.',
            }),
          ),
          include_related_searches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          }),
          keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
            }),
          ),
          license_models: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LicenseModelVideoRequestSchema)).annotate({
              description: 'Specifies the video licensing model(s).',
            }),
          ),
          orientations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoOrientationRequestSchema)).annotate({
              description: 'Return only videos with selected orientations.',
            }),
          ),
          min_clip_length: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Provides filtering by minimum length of video clip, in seconds',
            }),
          max_clip_length: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Provides filtering by maximum length of video, in seconds' }),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
          phrase: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'Free-text search query.' }),
          safe_search: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          }),
          sort_order: Schema.optionalKey(CreativeVideoSortOrderSchema),
          release_status: Schema.optionalKey(ReleaseStatusSchema),
          facet_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreateVideoSearchFacetsFieldsSchema)).annotate({
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
          ),
          facet_max_count: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Specifies the maximum number of facets to return per type. Default is 300.',
            }),
          include_facets: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether or not to include facets in the result set. Default is "false".',
            }),
          ),
          viewpoints: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ViewpointsFilterTypeSchema)).annotate({
              description: 'Filter based on viewpoint.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeVideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosCreativeByImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specifies the Getty video id to use in the search.',
            }),
          ),
          exclude_editorial_use_only: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            }),
          ),
          facet_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreateVideoSearchFacetsFieldsSchema)).annotate({
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            }),
          ),
          facet_max_count: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Specifies the maximum number of facets to return per type. Default is 300.',
            }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CreativeVideosFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
          image_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Specifies the location of the image to use in the search.',
            }),
          ),
          include_facets: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether or not to include facets in the result set. Default is "false".',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Request results starting at a page number (default is 1).' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
            }),
          product_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeVideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosEditorial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          age_of_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AgeOfPeopleFilterTypeSchema)).annotate({
              description: 'Provides filtering according to the age of individuals in a video.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search for videos by specific artists (free-text, comma-separated list of artists).',
            }),
          ),
          aspect_ratios: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoAspectRatioFilterTypeSchema)).annotate({
              description: 'Search for videos by specific aspect ratios.',
            }),
          ),
          collection_codes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Provides filtering by collection code.',
            }),
          ),
          collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
          compositions: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CompositionsFilterTypeSchema)).annotate({
              description: 'Filter based on video composition.',
            }),
          ),
          download_product: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
          ),
          editorial_video_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialVideoTypeSchema)).annotate({
              description: 'Allows filtering by types of video.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialVideosFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
          format_available: Schema.optionalKey(VideoFormatsRequestSchema),
          frame_rates: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoFrameRatesSchema)).annotate({
              description: 'Provides filtering by video frame rate (frames/second).',
            }),
          ),
          image_techniques: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTechniquesFilterTypeSchema)).annotate({
              description: 'Filter based on image technique.',
            }),
          ),
          include_related_searches: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          }),
          keyword_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
            }),
          ),
          min_clip_length: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Provides filtering by minimum length of video clip, in seconds',
            }),
          max_clip_length: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Provides filtering by maximum length of video clip, in seconds',
            }),
          orientations: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoOrientationRequestSchema)).annotate({
              description: 'Return only videos with selected orientations.',
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
          phrase: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'Free-text search query.' }),
          sort_order: Schema.optionalKey(SortOrderSchema),
          specific_people: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: "Allows filtering by specific peoples' names.",
            }),
          ),
          release_status: Schema.optionalKey(ReleaseStatusSchema),
          facet_fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(EditorialVideoSearchFacetsFieldsSchema)).annotate({
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
          ),
          include_facets: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether or not to include facets in the result set. Default is "false".',
            }),
          ),
          facet_max_count: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'Specifies the maximum number of facets to return per type. Default is 300.',
            }),
          viewpoints: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ViewpointsFilterTypeSchema)).annotate({
              description: 'Filter based on viewpoint.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditorialVideoSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3UsageBatchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Specifies a unique batch transaction id to identify the report.',
          }),
          asset_usages: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AssetUsageSchema)).annotate({
              description:
                'Identifies the list of asset id, usage count and date of usage combinations to record.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportUsageBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Videos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoDetailFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'A video id. For more than one video please use the /v3/video endpoint.',
          }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoDetailFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdDownloadhistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({ description: 'A video id.' }),
          company_downloads: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetDownloadHistoryResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdSameSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Identifies an existing video',
          }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AssociatedVideoDetailFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({ description: 'A video id.' }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AssociatedVideoDetailFieldValuesSchema)).annotate({
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
          ),
          page: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Identifies page to return. Default is 1.' }),
          page_size: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description: 'Specifies page size. Default is 30, maximum page_size is 100.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
