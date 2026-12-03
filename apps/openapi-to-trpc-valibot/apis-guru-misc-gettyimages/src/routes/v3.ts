import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          phrase: v.pipe(
            v.nullable(v.string()),
            v.description('Search images using a search phrase.'),
          ),
          style: AffiliateSearchStyleSchema,
        }),
      ),
    )
    .output(AffiliateImageSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AffiliatesSearchVideos: t.procedure
    .input(v.partial(v.object({ phrase: v.nullable(v.string()) })))
    .output(AffiliateVideoSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ArtistsImages: t.procedure
    .input(
      v.object({
        artist_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Name of artist for desired images')),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ArtistsImageSearchFieldValuesSchema)),
            v.description(
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default page is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.description('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ArtistsVideos: t.procedure
    .input(
      v.object({
        artist_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Name of artist for desired images')),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ArtistsVideoSearchFieldValuesSchema)),
            v.description(
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default page is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.description('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3AssetChangesChangeSets: t.procedure
    .input(
      v.partial(
        v.object({
          channel_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
            ),
          ),
          batch_size: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
            ),
          ),
        }),
      ),
    )
    .output(AssetChangesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3AssetChangesChangeSetsChangeSetId: t.procedure
    .input(
      v.object({
        'change-set-id': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AssetChangesChannels: t.procedure.output(v.array(ChannelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3AssetLicensingAssetId: t.procedure
    .input(
      v.object({
        assetId: v.pipe(
          v.nullable(v.string()),
          v.description('Getty Images assetId - examples 520621493, 112301284'),
        ),
        extended_licenses: v.array(ExtendedLicensesSchema),
        use_team_credits: v.optional(v.pipe(v.boolean(), v.description('Defaults to false.'))),
      }),
    )
    .output(AssetLicensingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3AssetManagementAssetsSendEvents: t.procedure
    .input(
      v.partial(
        v.object({
          last_offset: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
            ),
          ),
          event_count: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Specifies the number of events to return. Default is 50, maximum value is 100.',
            ),
          ),
        }),
      ),
    )
    .output(GetSendEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Boards: t.procedure
    .input(
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1).'),
        ),
        board_relationship: v.optional(BoardRelationshipSchema),
        sort_order: v.optional(BoardSortOrderSchema),
        pageSize: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Request number of boards to return in each page. (default is 30).'),
        ),
      }),
    )
    .output(BoardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Boards: t.procedure
    .input(BoardInfoSchema)
    .output(BoardCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BoardsBoardId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Retrieve details for a specific board.'),
        ),
      }),
    )
    .output(BoardDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to update.')),
        description: v.optional(v.nullable(v.string())),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to delete.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardIdAssets: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to add assets to.'),
        ),
        body: v.pipe(
          v.nullable(v.array(BoardAssetSchema)),
          v.description('List assets to add to the board.'),
        ),
      }),
    )
    .output(AddBoardAssetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdAssets: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to remove assets from.'),
        ),
        asset_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('List the assets to be removed from the board.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BoardsBoardIdAssetsAssetId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to add an asset to.'),
        ),
        asset_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdAssetsAssetId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to remove an asset from.'),
        ),
        asset_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the asset to remove from the board.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BoardsBoardIdComments: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to retrieve comments from.'),
        ),
      }),
    )
    .output(CommentsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BoardsBoardIdComments: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to add a comment to.'),
        ),
        text: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CommentCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BoardsBoardIdCommentsCommentId: t.procedure
    .input(
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board containing the comment to delete.'),
        ),
        comment_id: v.pipe(v.nullable(v.string()), v.description('Specify the comment to delete.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Collections: t.procedure.output(CollectionsListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3Countries: t.procedure.output(CountriesListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3CustomersCurrent: t.procedure.output(CustomerInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3Downloads: t.procedure
    .input(
      v.object({
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
            ),
          ),
        ),
        use_time: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
        product_type: v.optional(ProductTypeForDownloadsSchema),
        company_downloads: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
        ),
      }),
    )
    .output(GetDownloadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DownloadsImagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description(
            '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
          ),
        ),
        auto_download: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
          ),
        ),
        file_type: v.optional(DownloadFileTypeSchema),
        height: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
            ),
          ),
        ),
        product_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            ),
          ),
        ),
        product_type: v.optional(ProductTypeForDownloadsSchema),
        use_team_credits: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          ),
        ),
        download_notes: v.optional(v.nullable(v.string())),
        project_code: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3DownloadsVideosId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description(
            '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
          ),
        ),
        auto_download: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
          ),
        ),
        size: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Specifies the size to be downloaded.')),
        ),
        product_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            ),
          ),
        ),
        product_type: v.optional(ProductTypeForDownloadsSchema),
        use_team_credits: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
            ),
          ),
        ),
        download_notes: v.optional(v.nullable(v.string())),
        project_code: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Events: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description('A comma separated list of event ids.'),
          ),
          fields: v.pipe(
            v.nullable(v.array(EventDetailFieldValuesSchema)),
            v.description('A comma separated list of fields to return in the response.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3EventsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An event id.'),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(EventDetailFieldValuesSchema)),
            v.description('A comma separated list of fields to return in the response.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Images: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            ),
          ),
          fields: v.pipe(
            v.nullable(v.array(ImageDetailFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        }),
      ),
    )
    .output(ImagesDetailResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('An image id. For more than one image please use the /v3/images endpoint.'),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ImageDetailFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
      }),
    )
    .output(ImagesDetailResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdDownloadhistory: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('An image id.')),
        company_downloads: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
            ),
          ),
        ),
      }),
    )
    .output(AssetDownloadHistoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdSameSeries: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing image')),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ImagesFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3ImagesIdSimilar: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing image')),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ImagesFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An order id.'),
        ),
      }),
    )
    .output(OrderDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Products: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.pipe(
            v.nullable(v.array(ProductFieldValuesSchema)),
            v.description(
              'Comma separated list of fields. Allows product download requirements to be returned.',
            ),
          ),
        }),
      ),
    )
    .output(ProductsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PurchasedAssets: t.procedure
    .input(
      v.object({
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            75,
          ),
          v.description('Specifies page size. Default is 75, maximum page_size is 100.'),
        ),
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            ),
          ),
        ),
        company_purchases: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
        ),
      }),
    )
    .output(PreviousAssetPurchasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SearchByImageUploadsFileName: t.procedure
    .input(v.object({ 'file-name': v.pipe(v.nullable(v.string()), v.description('')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchEvents: t.procedure
    .input(
      v.object({
        editorial_segment: v.optional(EditorialSegmentContractSchema),
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(EventFieldValuesSchema)),
            v.description("Specifies fields to return. Default set is 'id','name','start_date'."),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1, maximum is 50).'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
          ),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Filters to events related to this phrase'),
        ),
        sort_order: v.optional(EventSearchSortOrderSchema),
      }),
    )
    .output(EventsSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImages: t.procedure
    .input(
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(AgeOfPeopleFilterTypeSchema)),
            v.description('Filter based on the age of individuals in an image.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for images by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            ),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
            ),
          ),
        ),
        compositions: v.optional(
          v.pipe(
            v.nullable(v.array(CompositionsFilterTypeSchema)),
            v.description('Filter based on image composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        embed_content_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Restrict search results to embeddable images. The default is false.'),
        ),
        event_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description('Filter based on specific events'),
          ),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.nullable(v.array(EthnicityFilterTypeSchema)),
            v.description(
              'Filter search results based on the ethnicity of individuals in an image.',
            ),
          ),
        ),
        exclude_nudity: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Excludes images containing nudity. The default is false.'),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ImagesFieldValuesSchema)),
            v.description("Specifies fields to return. Defaults to 'summary_set'."),
          ),
        ),
        file_types: v.optional(
          v.pipe(
            v.nullable(v.array(SearchFileTypeSchema)),
            v.description('Return only images having a specific file type.'),
          ),
        ),
        graphical_styles: v.optional(
          v.pipe(
            v.nullable(v.array(GraphicalStyleSchema)),
            v.description('Filter based on graphical style of the image.'),
          ),
        ),
        graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        minimum_size: v.optional(TeeShirtSizeSchema),
        number_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(NumberOfPeopleFilterTypeSchema)),
            v.description('Filter based on the number of people in the image.'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.nullable(v.array(ImageOrientationRequestSchema)),
            v.description('Return only images with selected aspect ratios.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1).'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        ),
        phrase: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
        ),
        sort_order: v.optional(BlendedImageSortOrderSchema),
        specific_people: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Return only images associated with specific people (using a comma-delimited list).',
            ),
          ),
        ),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesCreative: t.procedure
    .input(
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(AgeOfPeopleFilterTypeSchema)),
            v.description('Filter based on the age of individuals in an image.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for images by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            ),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
            ),
          ),
        ),
        compositions: v.optional(
          v.pipe(
            v.nullable(v.array(CompositionsFilterTypeSchema)),
            v.description('Filter based on image composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        embed_content_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Restrict search results to embeddable images. The default is false.'),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.nullable(v.array(EthnicityFilterTypeSchema)),
            v.description(
              'Filter search results based on the ethnicity of individuals in an image.',
            ),
          ),
        ),
        exclude_keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        exclude_nudity: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Excludes images containing nudity. The default is false.'),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreativeImagesFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        file_types: v.optional(
          v.pipe(
            v.nullable(v.array(SearchFileTypeSchema)),
            v.description('Return only images having a specific file type.'),
          ),
        ),
        graphical_styles: v.optional(
          v.pipe(
            v.nullable(v.array(GraphicalStyleSchema)),
            v.description('Filter based on graphical style of the image.'),
          ),
        ),
        graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        minimum_size: v.optional(TeeShirtSizeSchema),
        number_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(NumberOfPeopleFilterTypeSchema)),
            v.description('Filter based on the number of people in the image.'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.nullable(v.array(ImageOrientationRequestSchema)),
            v.description('Return only images with selected aspect ratios.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1).'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Search images using a search phrase.'),
        ),
        safe_search: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          ),
        ),
        sort_order: v.optional(CreativeImageSortOrderSchema),
        facet_fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreateImageSearchFacetsFieldsSchema)),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            300,
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
        ),
      }),
    )
    .output(CreativeImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesCreativeByImage: t.procedure
    .input(
      v.object({
        asset_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the Getty image id to use in the search.'),
          ),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        facet_fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreateImageSearchFacetsFieldsSchema)),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            300,
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreativeImagesFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        image_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the location of the image to use in the search.'),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1).'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        ),
        product_types: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
      }),
    )
    .output(SearchByImageResourceResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchImagesEditorial: t.procedure
    .input(
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(AgeOfPeopleFilterTypeSchema)),
            v.description('Filter based on the age of individuals in an image.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for images by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
            ),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        compositions: v.optional(
          v.pipe(
            v.nullable(v.array(CompositionsFilterTypeSchema)),
            v.description('Filter based on image composition.'),
          ),
        ),
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
            ),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        editorial_segments: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialSegmentContractSchema)),
            v.description('Return only events with a matching editorial segment.'),
          ),
        ),
        embed_content_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Restrict search results to embeddable images. The default is false.'),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.nullable(v.array(EthnicityFilterTypeSchema)),
            v.description(
              'Filter search results based on the ethnicity of individuals in an image.',
            ),
          ),
        ),
        event_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description('Filter based on specific events'),
          ),
        ),
        exclude_keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialImagesFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        file_types: v.optional(
          v.pipe(
            v.nullable(v.array(SearchFileTypeSchema)),
            v.description('Return only images having a specific file type.'),
          ),
        ),
        graphical_styles: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialGraphicalStyleSchema)),
            v.description('Filter based on graphical style of the image.'),
          ),
        ),
        graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        minimum_size: v.optional(TeeShirtSizeSchema),
        number_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(NumberOfPeopleFilterTypeSchema)),
            v.description('Filter based on the number of people in the image.'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.nullable(v.array(ImageOrientationRequestSchema)),
            v.description('Return only images with selected aspect ratios.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1).'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        ),
        phrase: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
        ),
        sort_order: v.optional(SortOrderSchema),
        specific_people: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Return only images associated with specific people (using a comma-delimited list).',
            ),
          ),
        ),
        minimum_quality_rank: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
            ),
          ),
        ),
        facet_fields: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialImageSearchFacetsFieldsSchema)),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            300,
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
        ),
      }),
    )
    .output(EditorialImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosCreative: t.procedure
    .input(
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(AgeOfPeopleFilterTypeSchema)),
            v.description('Provides filtering according to the age of individuals in a video.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        aspect_ratios: v.optional(
          v.pipe(
            v.nullable(v.array(VideoAspectRatioFilterTypeSchema)),
            v.description('Search for videos by specific aspect ratios.'),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Provides filtering by collection code.'),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        compositions: v.optional(
          v.pipe(
            v.nullable(v.array(CompositionsFilterTypeSchema)),
            v.description('Filter based on video composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        exclude_nudity: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Excludes videos containing nudity. The default is false.'),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        exclude_keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreativeVideosFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        format_available: v.optional(VideoFormatsRequestSchema),
        frame_rates: v.optional(
          v.pipe(
            v.nullable(v.array(VideoFrameRatesSchema)),
            v.description('Provides filtering by video frame rate (frames/second).'),
          ),
        ),
        image_techniques: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTechniquesFilterTypeSchema)),
            v.description('Filter based on image technique.'),
          ),
        ),
        include_related_searches: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        license_models: v.optional(
          v.pipe(
            v.nullable(v.array(LicenseModelVideoRequestSchema)),
            v.description('Specifies the video licensing model(s).'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.nullable(v.array(VideoOrientationRequestSchema)),
            v.description('Return only videos with selected orientations.'),
          ),
        ),
        min_clip_length: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('Provides filtering by minimum length of video clip, in seconds'),
        ),
        max_clip_length: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('Provides filtering by maximum length of video, in seconds'),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Free-text search query.'),
        ),
        safe_search: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          ),
        ),
        sort_order: v.optional(CreativeVideoSortOrderSchema),
        release_status: v.optional(ReleaseStatusSchema),
        facet_fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreateVideoSearchFacetsFieldsSchema)),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            300,
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        viewpoints: v.optional(
          v.pipe(
            v.nullable(v.array(ViewpointsFilterTypeSchema)),
            v.description('Filter based on viewpoint.'),
          ),
        ),
      }),
    )
    .output(CreativeVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosCreativeByImage: t.procedure
    .input(
      v.object({
        asset_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the Getty video id to use in the search.'),
          ),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        facet_fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreateVideoSearchFacetsFieldsSchema)),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            300,
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(CreativeVideosFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        image_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the location of the image to use in the search.'),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Request results starting at a page number (default is 1).'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        ),
        product_types: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
      }),
    )
    .output(CreativeVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchVideosEditorial: t.procedure
    .input(
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.nullable(v.array(AgeOfPeopleFilterTypeSchema)),
            v.description('Provides filtering according to the age of individuals in a video.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        aspect_ratios: v.optional(
          v.pipe(
            v.nullable(v.array(VideoAspectRatioFilterTypeSchema)),
            v.description('Search for videos by specific aspect ratios.'),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Provides filtering by collection code.'),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        compositions: v.optional(
          v.pipe(
            v.nullable(v.array(CompositionsFilterTypeSchema)),
            v.description('Filter based on video composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        editorial_video_types: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialVideoTypeSchema)),
            v.description('Allows filtering by types of video.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialVideosFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        format_available: v.optional(VideoFormatsRequestSchema),
        frame_rates: v.optional(
          v.pipe(
            v.nullable(v.array(VideoFrameRatesSchema)),
            v.description('Provides filtering by video frame rate (frames/second).'),
          ),
        ),
        image_techniques: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTechniquesFilterTypeSchema)),
            v.description('Filter based on image technique.'),
          ),
        ),
        include_related_searches: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        min_clip_length: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('Provides filtering by minimum length of video clip, in seconds'),
        ),
        max_clip_length: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('Provides filtering by maximum length of video clip, in seconds'),
        ),
        orientations: v.optional(
          v.pipe(
            v.nullable(v.array(VideoOrientationRequestSchema)),
            v.description('Return only videos with selected orientations.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Free-text search query.'),
        ),
        sort_order: v.optional(SortOrderSchema),
        specific_people: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description("Allows filtering by specific peoples' names."),
          ),
        ),
        release_status: v.optional(ReleaseStatusSchema),
        facet_fields: v.optional(
          v.pipe(
            v.nullable(v.array(EditorialVideoSearchFacetsFieldsSchema)),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            300,
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
        ),
        viewpoints: v.optional(
          v.pipe(
            v.nullable(v.array(ViewpointsFilterTypeSchema)),
            v.description('Filter based on viewpoint.'),
          ),
        ),
      }),
    )
    .output(EditorialVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3UsageBatchesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('Specifies a unique batch transaction id to identify the report.'),
        ),
        asset_usages: v.optional(
          v.pipe(
            v.nullable(v.array(AssetUsageSchema)),
            v.description(
              'Identifies the list of asset id, usage count and date of usage combinations to record.',
            ),
          ),
        ),
      }),
    )
    .output(ReportUsageBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Videos: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            ),
          ),
          fields: v.pipe(
            v.nullable(v.array(VideoDetailFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('A video id. For more than one video please use the /v3/video endpoint.'),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(VideoDetailFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdDownloadhistory: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('A video id.')),
        company_downloads: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
            ),
          ),
        ),
      }),
    )
    .output(AssetDownloadHistoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdSameSeries: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing video')),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(AssociatedVideoDetailFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VideosIdSimilar: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('A video id.')),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(AssociatedVideoDetailFieldValuesSchema)),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description('Identifies page to return. Default is 1.'),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
