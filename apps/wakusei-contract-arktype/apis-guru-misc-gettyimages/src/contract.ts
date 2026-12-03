import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getV3AffiliatesSearchImages: oc
    .route({
      method: 'GET',
      path: '/v3/affiliates/search/images',
      tags: ['AffiliateSearch'],
      successDescription: 'Success',
    })
    .input(
      type({
        'phrase?': type('string | null').describe('Search images using a search phrase.'),
        'style?': AffiliateSearchStyleSchema,
      }),
    )
    .output(AffiliateImageSearchResponseSchema),
  getV3AffiliatesSearchVideos: oc
    .route({
      method: 'GET',
      path: '/v3/affiliates/search/videos',
      tags: ['AffiliateSearch'],
      successDescription: 'Success',
    })
    .input(type({ 'phrase?': type('string | null') }))
    .output(AffiliateVideoSearchResponseSchema),
  getV3ArtistsImages: oc
    .route({
      method: 'GET',
      path: '/v3/artists/images',
      tags: ['Artists'],
      summary: 'Search for images by a photographer',
    })
    .input(
      type({
        'artist_name?': type('string | null').describe('Name of artist for desired images'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ArtistsImageSearchFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
              ),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default page is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
      }),
    ),
  getV3ArtistsVideos: oc
    .route({
      method: 'GET',
      path: '/v3/artists/videos',
      tags: ['Artists'],
      summary: 'Search for videos by a photographer',
    })
    .input(
      type({
        'artist_name?': type('string | null').describe('Name of artist for desired images'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ArtistsVideoSearchFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
              ),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default page is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
      }),
    ),
  putV3AssetChangesChangeSets: oc
    .route({
      method: 'PUT',
      path: '/v3/asset-changes/change-sets',
      tags: ['AssetChanges'],
      summary: 'Get asset change notifications.',
      description:
        "# Asset Changes\n\nGet notifications about new, updated or deleted assets for a specific channel.\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource. \n\nMaximum batch size is 2200.\n\nChange-sets must be confirmed before a new batch of notifications can be retrieved from this endpoint. Use the DELETE asset-changes/change-sets/{change-set-id} endpoint to confirm reciept of these notifications.\n\nValues returned for asset_type include Image, Film, and null. Values returned for asset_lifecycle include New, Update, and Delete.\n\nDelete notifications may be provided for asset ids that have not previously been received as New or Update notifications. Delete notifications may return null for the asset_type.\n\nIf there are no notifications in the channel an empty response body will be returned.\n\nNotifications older than 60 days will be removed from partner channels.\n",
      successDescription: 'Success - Channel contains unconfirmed asset change notifications',
    })
    .input(
      type({
        'channel_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
          ),
        'batch_size?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
            ),
        ),
      }),
    )
    .output(AssetChangesSchema),
  deleteV3AssetChangesChangeSetsChangeSetId: oc
    .route({
      method: 'DELETE',
      path: '/v3/asset-changes/change-sets/{change-set-id}',
      tags: ['AssetChanges'],
      summary: 'Confirm asset change notifications.',
      description:
        "# Delete Asset Changes\n\nConfirm asset changes acknowledges receipt of asset changes (from the PUT asset-changes endpoint).\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource.\n\nUse the change_set_id from the PUT asset-changes/change-sets endpoint to confirm receipt of notifications.\n",
      successDescription: 'Success',
    })
    .input(
      type({
        'change-set-id': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
          ),
      }),
    ),
  getV3AssetChangesChannels: oc
    .route({
      method: 'GET',
      path: '/v3/asset-changes/channels',
      tags: ['AssetChanges'],
      summary: 'Get a list of asset change notification channels.',
      description:
        "# Get Partner Channels\n\nRetrieves the channel data for the partner. This data can be used to populate the channel_id parameter in the Put Asset Changes query.\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource.\n\nPartners who have a channel that has been removed should contact their sales representative to be set up again.\n\n",
      successDescription: 'Success',
    })
    .output(type(ChannelSchema).array()),
  postV3AssetLicensingAssetId: oc
    .route({
      method: 'POST',
      path: '/v3/asset-licensing/{assetId}',
      tags: ['AssetLicensing'],
      summary: 'Endpoint for acquiring extended licenses with iStock credits for an asset.',
      successDescription: 'Success',
    })
    .input(
      type({
        assetId: type('string | null').describe(
          'Getty Images assetId - examples 520621493, 112301284',
        ),
        extended_licenses: type(ExtendedLicensesSchema).array(),
        'use_team_credits?': type('boolean').describe('Defaults to false.'),
      }),
    )
    .output(AssetLicensingResponseSchema),
  getV3AssetManagementAssetsSendEvents: oc
    .route({
      method: 'GET',
      path: '/v3/asset-management/assets/send-events',
      tags: ['AssetManagement'],
      successDescription: 'Success',
    })
    .input(
      type({
        'last_offset?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
          ),
        'event_count?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Specifies the number of events to return. Default is 50, maximum value is 100.',
            ),
        ),
      }),
    )
    .output(GetSendEventsResponseSchema),
  getV3Boards: oc
    .route({
      method: 'GET',
      path: '/v3/boards',
      tags: ['Boards'],
      summary: 'Get all boards that the user participates in',
      successDescription: 'Success',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1).'),
        'board_relationship?': BoardRelationshipSchema,
        'sort_order?': BoardSortOrderSchema,
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request number of boards to return in each page. (default is 30).'),
      }),
    )
    .output(BoardListSchema),
  postV3Boards: oc
    .route({
      method: 'POST',
      path: '/v3/boards',
      tags: ['Boards'],
      summary: 'Create a new board',
      successStatus: 201,
    })
    .input(BoardInfoSchema)
    .output(BoardCreatedSchema),
  getV3BoardsBoardId: oc
    .route({
      method: 'GET',
      path: '/v3/boards/{board_id}',
      tags: ['Boards'],
      summary: 'Get assets and metadata for a specific board',
      successDescription: 'Success',
    })
    .input(
      type({ board_id: type('string | null').describe('Retrieve details for a specific board.') }),
    )
    .output(BoardDetailSchema),
  putV3BoardsBoardId: oc
    .route({
      method: 'PUT',
      path: '/v3/boards/{board_id}',
      tags: ['Boards'],
      summary: 'Update a board',
      successDescription: 'Success',
    })
    .input(
      type({
        board_id: type('string | null').describe('Specify the board to update.'),
        'description?': type('string | null'),
        name: type('string'),
      }),
    ),
  deleteV3BoardsBoardId: oc
    .route({
      method: 'DELETE',
      path: '/v3/boards/{board_id}',
      tags: ['Boards'],
      summary: 'Delete a board',
      successDescription: 'Success',
    })
    .input(type({ board_id: type('string | null').describe('Specify the board to delete.') })),
  putV3BoardsBoardIdAssets: oc
    .route({
      method: 'PUT',
      path: '/v3/boards/{board_id}/assets',
      tags: ['Boards'],
      summary: 'Add assets to a board',
      successStatus: 201,
    })
    .input(
      type({ board_id: type('string | null').describe('Specify the board to add assets to.') }),
    )
    .output(AddBoardAssetsResultSchema),
  deleteV3BoardsBoardIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/v3/boards/{board_id}/assets',
      tags: ['Boards'],
      summary: 'Remove assets from a board',
      successDescription: 'Success',
    })
    .input(
      type({
        board_id: type('string | null').describe('Specify the board to remove assets from.'),
        'asset_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('List the assets to be removed from the board.'),
        ),
      }),
    ),
  putV3BoardsBoardIdAssetsAssetId: oc
    .route({
      method: 'PUT',
      path: '/v3/boards/{board_id}/assets/{asset_id}',
      tags: ['Boards'],
      summary: 'Add an asset to a board',
      successStatus: 201,
    })
    .input(
      type({
        board_id: type('string | null').describe('Specify the board to add an asset to.'),
        asset_id: type('string | null').describe(
          "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
        ),
      }),
    ),
  deleteV3BoardsBoardIdAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v3/boards/{board_id}/assets/{asset_id}',
      tags: ['Boards'],
      summary: 'Remove an asset from a board',
      successDescription: 'Success',
    })
    .input(
      type({
        board_id: type('string | null').describe('Specify the board to remove an asset from.'),
        asset_id: type('string | null').describe('Specify the asset to remove from the board.'),
      }),
    ),
  getV3BoardsBoardIdComments: oc
    .route({
      method: 'GET',
      path: '/v3/boards/{board_id}/comments',
      tags: ['Boards'],
      summary: 'Get comments from a board',
      successDescription: 'Success',
    })
    .input(
      type({
        board_id: type('string | null').describe('Specify the board to retrieve comments from.'),
      }),
    )
    .output(CommentsListSchema),
  postV3BoardsBoardIdComments: oc
    .route({
      method: 'POST',
      path: '/v3/boards/{board_id}/comments',
      tags: ['Boards'],
      summary: 'Add a comment to a board',
      successStatus: 201,
    })
    .input(
      type({
        board_id: type('string | null').describe('Specify the board to add a comment to.'),
        'text?': type('string | null'),
      }),
    )
    .output(CommentCreatedSchema),
  deleteV3BoardsBoardIdCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/v3/boards/{board_id}/comments/{comment_id}',
      tags: ['Boards'],
      summary: 'Delete a comment from a board',
      successDescription: 'Success',
    })
    .input(
      type({
        board_id: type('string | null').describe(
          'Specify the board containing the comment to delete.',
        ),
        comment_id: type('string | null').describe('Specify the comment to delete.'),
      }),
    ),
  getV3Collections: oc
    .route({
      method: 'GET',
      path: '/v3/collections',
      tags: ['Collections'],
      summary: 'Gets collections applicable for the customer.',
      description:
        "Use this endpoint to retrieve collections associated with your Getty Images account. To browse available collections see our [Image collections page]( http://www.gettyimages.com/creative-images/collections).\n\nYou'll need an API key and access token to use this resource.\n",
    })
    .output(CollectionsListSchema),
  getV3Countries: oc
    .route({
      method: 'GET',
      path: '/v3/countries',
      tags: ['Countries'],
      summary: 'Gets countries codes and names.',
      description:
        "Returns a list of country objects that contains country name, two letter ISO abbreviation and three letter ISO abbreviation.\n\nYou'll need an API key and access token to use this resource.\n",
    })
    .output(CountriesListSchema),
  getV3CustomersCurrent: oc
    .route({
      method: 'GET',
      path: '/v3/customers/current',
      tags: ['Customers'],
      summary: 'Returns information about the current user.',
      description:
        "Returns the first, middle and last name of the authenticated user.\n\nYou'll need an API key and access token to use this resource.\n\t\nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n",
    })
    .output(CustomerInfoResponseSchema),
  getV3Downloads: oc
    .route({
      method: 'GET',
      path: '/v3/downloads',
      tags: ['Downloads'],
      summary: "Returns information about a customer's downloaded assets.",
      description:
        "Returns information about a customer's previously downloaded assets.\n\nYou'll need an API key and access token to use this resource.\n \n\t\nThis endpoint requires being a Getty Images customer to limit your results to only assets that you have a license to use, \nyou need to also include an authorization token in the header of your request. \nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n",
    })
    .input(
      type({
        'date_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
          ),
        'date_to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
          ),
        'use_time?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
        'product_type?': ProductTypeForDownloadsSchema,
        'company_downloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
      }),
    )
    .output(GetDownloadsResponseSchema),
  postV3DownloadsImagesId: oc
    .route({
      method: 'POST',
      path: '/v3/downloads/images/{id}',
      tags: ['Downloads'],
      summary: 'Download an image',
      description:
        'Use this endpoint to generate download URLs and related data for images you are authorized to download.\n\nMost product offerings have enforced periodic download limits such as monthly, weekly, and daily. When this operation executes, the count of allowed downloads is decremented by one for the product offering. Once the download limit is reached for a given product offering, no further downloads may be requested for that product offering until the next download period.\n\nThe download limit for a given download period is covered in your product agreement established with Getty Images.\n\nYou\'ll need an API key and a [Resource Owner Grant or Implicit Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\n\n## Auto Downloads\nThe `auto_download` request query parameter specifies whether to automatically download the image.\n\nIf the `auto_download` request query parameter is set to _true_, the API will return an HTTP status code 303 *See Other*. Your client code will need to process this response and redirect to the URI specified in the *Location* header to enable you to automatically download the file. The redirection workflow follows the [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4.4).\n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/images/[asset_id]?auto_download=true\n```\n\nServer Response:\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response Location header. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\n```\nHTTP/1.1 303 See Other\nLocation: https://delivery.gettyimages.com/...\n```\n\nIf the `auto_download` request query parameter is set to false, the API will return a HTTP status code 200, along with the URI in the response body which can be used to download the image. \n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/images/[asset_id]?auto_download=false\n```\n\nServer Response:\n\n```\nHTTP/1.1 200 OK\n{\n\t"uri": "https://delivery.gettyimages.com/..."\n}\n```\n## Downloading Via the Returned URI\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\nThe URI returned by this call should be considered opaque and the format could change at any time.\nIn order to get the filename, length or file type, the response headers must be inspected. An example\nresponse follows:\n\n```\ncontent-length: 33959979\ncontent-type: image/jpeg\ncontent-disposition: attachment; filename=GettyImages-1167612765.jpg\n```\n\nThe `content-disposition` header must be parsed to get a usable filename.\n\n## Download URI expiration\n\nDownload URIs are _**only valid for 24 hours**_, starting from the moment they are returned from this call.\n',
    })
    .input(
      type({
        id: type('string | null').describe(
          '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
        ),
        'auto_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
          ),
        'file_type?': DownloadFileTypeSchema,
        'height?': type('string | null').describe(
          '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
        ),
        'product_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            ),
        ),
        'product_type?': ProductTypeForDownloadsSchema,
        'use_team_credits?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
            ),
        ),
        'download_notes?': type('string | null'),
        'project_code?': type('string | null'),
      }),
    ),
  postV3DownloadsVideosId: oc
    .route({
      method: 'POST',
      path: '/v3/downloads/videos/{id}',
      tags: ['Downloads'],
      summary: 'Download a video',
      description:
        'Use this endpoint to generate download URLs and related data for videos you are authorized to download.\n\nMost product offerings have enforced periodic download limits such as monthly, weekly, and daily. When this operation executes, the count of allowed downloads is decremented by one for the product offering. Once the download limit is reached for a given product offering, no further downloads may be requested for that product offering until the next download period.\n\nThe download limit for a given download period is covered in your product agreement established with Getty Images.\n\nYou\'ll need an API key and a [Resource Owner Grant or Implicit Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\n\n## Auto Downloads\nThe `auto_download` request query parameter specifies whether to automatically download the video.\n\nIf the `auto_download` request query parameter is set to _true_, the API will return an HTTP status code 303 *See Other*. Your client code will need to process this response and redirect to the URI specified in the *Location* header to enable you to automatically download the file. The redirection workflow follows the [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4.4).\n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/videos/[asset_id]?auto_download=true\n```\n\nServer Response:\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response Location header. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\n```\nHTTP/1.1 303 See Other\nLocation: https://delivery.gettyimages.com/...\n```\n\nIf the `auto_download` request query parameter is set to false, the API will return a HTTP status code 200, along with the URI in the response body which can be used to download the video. \n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/videos/[asset_id]?auto_download=false\n```\n\nServer Response:\n\n```\nHTTP/1.1 200 OK\n{\n\t"uri": "https://delivery.gettyimages.com/..."\n}\n```\n\n## Downloading Via the Returned URI\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\nThe URI returned by this call should be considered opaque and the format could change at any time.\nIn order to get the filename, length or file type, the response headers must be inspected. An example\nresponse follows:\n\n```\ncontent-length: 283925783\ncontent-type: video/quicktime\ncontent-disposition: attachment; filename=GettyImages-690773579.mov\n```\n\nThe `content-disposition` header must be parsed to get a usable filename.\n\n## Download URI expiration\n\nDownload URIs are _**only valid for 24 hours**_, starting from the moment they are returned from this call.\n',
    })
    .input(
      type({
        id: type('string | null').describe(
          '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
        ),
        'auto_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
          ),
        'size?': type('string | null').describe('Specifies the size to be downloaded.'),
        'product_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            ),
        ),
        'product_type?': ProductTypeForDownloadsSchema,
        'use_team_credits?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
            ),
        ),
        'download_notes?': type('string | null'),
        'project_code?': type('string | null'),
      }),
    ),
  getV3Events: oc
    .route({
      method: 'GET',
      path: '/v3/events',
      tags: ['Events'],
      summary: 'Get metadata for multiple events',
      description:
        'This endpoint returns the detailed event metadata for all specified events. Getty Images news, sports and entertainment photographers and\nvideographers cover editorially relevant events occurring around the world.  All images or video clips produced in association with \nan event, are assigned the same EventID. EventIDs are part of the meta-data returned in SearchForImages Results. Only content \nproduced under a Getty Images brand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) \nwill be consistently assigned an EventID. The Event framework may also be used to group similar content, such as \n"Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week". \n\nYou\'ll need an API key and access token to use this resource.\n',
    })
    .input(
      type({
        'ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe('A comma separated list of event ids.'),
          ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EventDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe('A comma separated list of fields to return in the response.'),
          ),
        ),
      }),
    ),
  getV3EventsId: oc
    .route({
      method: 'GET',
      path: '/v3/events/{id}',
      tags: ['Events'],
      summary: 'Get metadata for a single event',
      description:
        'This endpoint returns the detailed event metadata for a specified event. Getty Images news, sports and entertainment \nphotographers and videographers cover editorially relevant events occurring around the world.  \nAll images or video clips produced in association with an event, are assigned the same EventID. \nEventIDs are part of the meta-data returned in SearchForImages Results. Only content produced under a Getty Images \nbrand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) will be \nconsistently assigned an EventID. The Event framework may also be used to group similar content, such as \n"Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week". \n\nYou\'ll need an API key and access token to use this resource.\n',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('An event id.'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EventDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe('A comma separated list of fields to return in the response.'),
          ),
        ),
      }),
    ),
  getV3Images: oc
    .route({
      method: 'GET',
      path: '/v3/images',
      tags: ['Images'],
      summary: 'Get metadata for multiple images by supplying multiple image ids',
      description:
        'This endpoint returns the detailed image metadata for all specified images.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build \nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "artist",\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist", \n        "artist_title", \n        "asset_family",\n        "call_for_image",\n        "caption", \n        "city",\n        "collection_code",\n        "collection_id", \n        "collection_name",\n        "color_type", \n        "copyright", \n        "country", \n        "credit_line", \n        "date_created", \n        "date_submitted",\n        "download_sizes", \n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "state_province", \n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution\nfiles that are most frequently used to build a UI displaying search results. The following fields are provided for every image \nin your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
    })
    .input(
      type({
        'ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
              ),
          ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
      }),
    )
    .output(ImagesDetailResultsSchema),
  getV3ImagesId: oc
    .route({
      method: 'GET',
      path: '/v3/images/{id}',
      tags: ['Images'],
      summary: 'Get metadata for a single image by supplying one image id',
      description:
        'This endpoint returns the detailed image metadata for a specified image.\n\nYou\'ll need an API key and access token to use this resource. \n \n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that\nare often used to build search response results. The following fields are provided for every image in your\nresult set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "artist",\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are \noften used to build a detailed view of images. The following fields are provided for every image in your \nresult set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist", \n        "artist_title", \n        "asset_family",\n        "call_for_image",\n        "caption", \n        "city",\n        "collection_code",\n        "collection_id", \n        "collection_name",\n        "color_type", \n        "copyright", \n        "country", \n        "credit_line", \n        "date_created", \n        "date_submitted",\n        "download_sizes", \n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "state_province", \n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low\nresolution files that are most frequently used to build a UI displaying search results. The following fields are provided\nfor every image in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n\n\n\n          "name": "string",\n          "uri": "string"',
    })
    .input(
      type({
        id: type('string | null').describe(
          'An image id. For more than one image please use the /v3/images endpoint.',
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
      }),
    )
    .output(ImagesDetailResultsSchema),
  getV3ImagesIdDownloadhistory: oc
    .route({
      method: 'GET',
      path: '/v3/images/{id}/downloadhistory',
      tags: ['Images'],
      summary: "Returns information about a customer's download history for a specific asset",
    })
    .input(
      type({
        id: type('string | null').describe('An image id.'),
        'company_downloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
      }),
    )
    .output(AssetDownloadHistoryResultsSchema),
  getV3ImagesIdSameSeries: oc
    .route({
      method: 'GET',
      path: '/v3/images/{id}/same-series',
      tags: ['Images'],
      summary: 'Retrieve creative images from the same series',
      description:
        'This endpoint will provide the list of images, if any exist, from the same series as the specified creative asset id. These images are typically from the same photo shoot. This functionality will not work for editorial assets.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build\nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ]\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result\nset when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
    })
    .input(
      type({
        id: type('string | null').describe('Identifies an existing image'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImagesFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema),
  getV3ImagesIdSimilar: oc
    .route({
      method: 'GET',
      path: '/v3/images/{id}/similar',
      tags: ['Images'],
      summary: 'Retrieve similar images',
      description:
        'This endpoint will provide a list of images that are similar to the specified asset id.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build\nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ]\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result\nset when you include **display_set** in your request.\n\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
    })
    .input(
      type({
        id: type('string | null').describe('Identifies an existing image'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImagesFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema),
  getV3OrdersId: oc
    .route({
      method: 'GET',
      path: '/v3/orders/{id}',
      tags: ['Orders'],
      summary: 'Get order metadata',
      description:
        "This endpoint returns detailed order metadata for a specified order.\nUse of this endpoint requires configuration changes to your API key. \n\nYou'll need an API key and access token to use this resource.",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('An order id.'),
      }),
    )
    .output(OrderDetailSchema),
  getV3Products: oc
    .route({
      method: 'GET',
      path: '/v3/products',
      tags: ['Products'],
      summary: 'Get Products',
      description:
        "This endpoint returns all products available to the username used during authentication. As such, this endpoint requires the use of\na fully authorized access_token. The product data can then be used as search filters, restricting results to images from a specific product.\n\nYou'll need an API key and access token to use this resource.\n",
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ProductFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Comma separated list of fields. Allows product download requirements to be returned.',
              ),
          ),
        ),
      }),
    )
    .output(ProductsResultSchema),
  getV3PurchasedAssets: oc
    .route({
      method: 'GET',
      path: '/v3/purchased-assets',
      tags: ['Purchases'],
      summary: 'Get Previously Purchased Images and Video',
      description:
        "This endpoint returns a list of all assets purchased on gettyimages.com by the username used for authentication. \nUse of this endpoint requires configuration changes to your API key. Please contact your sales representative\nto learn more.\n\nYou'll need an API key and access token to use this resource.\n",
    })
    .input(
      type({
        'date_to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 75, maximum page_size is 100.'),
        'date_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
          ),
        'company_purchases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
      }),
    )
    .output(PreviousAssetPurchasesSchema),
  putV3SearchByImageUploadsFileName: oc
    .route({
      method: 'PUT',
      path: '/v3/search/by-image/uploads/{file-name}',
      tags: ['Search'],
      summary: 'Upload image for use by the search creative images/videos operations',
      successDescription: 'Success',
    })
    .input(type({ 'file-name': type('string | null').describe('') })),
  getV3SearchEvents: oc
    .route({
      method: 'GET',
      path: '/v3/search/events',
      tags: ['Search'],
      summary: 'Search for events',
      description:
        'Use this endpoint to search Getty Images news, sports and entertainment events. Getty Images photographers and videographers cover editorially relevant events occurring around the world.  All images or video clips produced in association with an event, are assigned the same EventID. EventIDs are part of the meta-data returned in Search Results. Only content produced under a Getty Images brand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) will be consistently assigned an EventID. The Event framework may also be used to group similar content, such as "Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week".   \n\nYou\'ll need an API key and access token to use this resource.\n\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n',
    })
    .input(
      type({
        'editorial_segment?': EditorialSegmentContractSchema,
        'date_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
          ),
        'date_to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
          ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EventFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe("Specifies fields to return. Default set is 'id','name','start_date'."),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1, maximum is 50).'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
          ),
        'phrase?': type('string | null').describe('Filters to events related to this phrase'),
        'sort_order?': EventSearchSortOrderSchema,
      }),
    )
    .output(EventsSearchResultSchema),
  getV3SearchImages: oc
    .route({
      method: 'GET',
      path: '/v3/search/images',
      tags: ['Search'],
      summary: 'Search for both creative and editorial images - *** DEPRECATED ***',
      description:
        '## _This endpoint draws from such a large diversity of content, the results will not be as relevant as when the more specific Creative or Editorial endpoints are used. Additionally, the response time for this endpoint is slower compared to that for Creative and Editorial-specific endpoints. For these reasons,_ _**it is highly recommended that those endpoints are used instead of this blended endpoint.**_\n\n\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.<br>\nTo include your API token in the search request, add it to the headers as a Bearer token (example in curl):\n\n\t-H "Authorization: Bearer <your-token>"\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of images. \nThe following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most \nfrequently used to build a UI displaying search results. The following fields are provided for every image in your result set when you include **display_set**\nin your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
    })
    .input(
      type({
        'age_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AgeOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on the age of individuals in an image.'),
          ),
        ),
        'artists?': type('string | null').describe(
          'Search for images by specific artists (free-text, comma-separated list of artists).',
        ),
        'collection_codes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
              ),
          ),
        ),
        'collections_filter_type?': CollectionsFilterTypeSchema,
        'color?': type('string | null').describe(
          'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
        ),
        'compositions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CompositionsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on image composition.'),
          ),
        ),
        'download_product?': type('string | null').describe(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
        'embed_content_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Restrict search results to embeddable images. The default is false.'),
        'event_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe('Filter based on specific events'),
          ),
        ),
        'ethnicity?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EthnicityFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter search results based on the ethnicity of individuals in an image.'),
          ),
        ),
        'exclude_nudity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Excludes images containing nudity. The default is false.'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImagesFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe("Specifies fields to return. Defaults to 'summary_set'."),
          ),
        ),
        'file_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SearchFileTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only images having a specific file type.'),
          ),
        ),
        'graphical_styles?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(GraphicalStyleSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on graphical style of the image.'),
          ),
        ),
        'graphical_styles_filter_type?': GraphicalStylesFilterTypeSchema,
        'include_related_searches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        'keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'minimum_size?': TeeShirtSizeSchema,
        'number_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(NumberOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on the number of people in the image.'),
          ),
        ),
        'orientations?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageOrientationRequestSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only images with selected aspect ratios.'),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1).'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        'phrase?': type('string | null').describe('Search images using a search phrase.'),
        'sort_order?': BlendedImageSortOrderSchema,
        'specific_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Return only images associated with specific people (using a comma-delimited list).',
              ),
          ),
        ),
      }),
    )
    .output(ImageSearchItemSearchResultsSchema),
  getV3SearchImagesCreative: oc
    .route({
      method: 'GET',
      path: '/v3/search/images/creative',
      tags: ['Search'],
      summary: 'Search for creative images only',
      description:
        'Use this endpoint to search our contemporary stock photos, illustrations and archival images.\n\nYou\'ll need an API key and access token to use this resource.\n \nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to \nbuild search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to \nbuild a detailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution\nfiles that are most frequently used to build a UI displaying search results. The following fields are provided for every image \nin your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
    })
    .input(
      type({
        'age_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AgeOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on the age of individuals in an image.'),
          ),
        ),
        'artists?': type('string | null').describe(
          'Search for images by specific artists (free-text, comma-separated list of artists).',
        ),
        'collection_codes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
              ),
          ),
        ),
        'collections_filter_type?': CollectionsFilterTypeSchema,
        'color?': type('string | null').describe(
          'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
        ),
        'compositions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CompositionsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on image composition.'),
          ),
        ),
        'download_product?': type('string | null').describe(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
        'embed_content_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Restrict search results to embeddable images. The default is false.'),
        'ethnicity?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EthnicityFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter search results based on the ethnicity of individuals in an image.'),
          ),
        ),
        'exclude_keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'exclude_nudity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Excludes images containing nudity. The default is false.'),
        'exclude_editorial_use_only?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreativeImagesFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
        'file_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SearchFileTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only images having a specific file type.'),
          ),
        ),
        'graphical_styles?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(GraphicalStyleSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on graphical style of the image.'),
          ),
        ),
        'graphical_styles_filter_type?': GraphicalStylesFilterTypeSchema,
        'include_related_searches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        'keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'minimum_size?': TeeShirtSizeSchema,
        'number_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(NumberOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on the number of people in the image.'),
          ),
        ),
        'orientations?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageOrientationRequestSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only images with selected aspect ratios.'),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1).'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        'phrase?': type('string | null').describe('Search images using a search phrase.'),
        'safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          ),
        'sort_order?': CreativeImageSortOrderSchema,
        'facet_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreateImageSearchFacetsFieldsSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              ),
          ),
        ),
        'include_facets?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
        ),
        'facet_max_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
      }),
    )
    .output(CreativeImageSearchResultsSchema),
  getV3SearchImagesCreativeByImage: oc
    .route({
      method: 'GET',
      path: '/v3/search/images/creative/by-image',
      tags: ['Search'],
      summary: 'Search for creative images based on url',
      description:
        "Search for **similar creative images** by passing an `image_url` to an uploaded image OR an `asset_id` of an asset in our catalog.  All responses will have the `exclude_nudity` filter automatically applied.\n\n## Searching by URL\n\nBefore calling the search by image endpoint, an image in JPEG format must be uploaded to `https://api.gettyimages.com/v3/search/by-image/uploads/{CLIENT_IMAGE.jpg}`, where the client defines the `{CLIENT_IMAGE.jpg}` portion of the URL.\n\nFor example, using cURL:\n\n``` sh\ncurl -i -X PUT https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg -H 'Content-Type: image/jpeg' -H 'Api-Key: API_KEY' --data-binary \"@testimage.jpg\"\n```\n\nOnce the image has been uploaded, use the full URL in the `image_url` parameter, e.g. `image_url=https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg`.\n\n- Uploaded files must be 10MB or smaller.\n- Uploads to the same URL will overwrite each other, so ensure that the client application is handling naming uniqueness appropriately.\n- Uploads expire after 24 hours.\n- Uploads and searches must be performed using the _same_ API Key.\n\n## Searching by asset id\n\nWhen searching by `asset_id`, any image or video asset id in the Getty/iStock catalog can be used as the source for similar images.\n",
      successDescription: 'Success',
    })
    .input(
      type({
        'asset_id?': type('string | null').describe(
          'Specifies the Getty image id to use in the search.',
        ),
        'exclude_editorial_use_only?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            ),
        ),
        'facet_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreateImageSearchFacetsFieldsSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
              ),
          ),
        ),
        'facet_max_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreativeImagesFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
        'image_url?': type('string | null').describe(
          'Specifies the location of the image to use in the search.',
        ),
        'include_facets?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1).'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        'product_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
              ),
          ),
        ),
      }),
    )
    .output(SearchByImageResourceResultsSchema),
  getV3SearchImagesEditorial: oc
    .route({
      method: 'GET',
      path: '/v3/search/images/editorial',
      tags: ['Search'],
      summary: 'Search for editorial images only',
      description:
        'Use this endpoint to search our editorial stock photos, illustrations and archival images.  Editorial images represent newsworthy events or illustrate matters of general interest, such as news, sport and entertainment and are generally intended for editorial use.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\nTo include your API token in the search request, add it to the headers as a Bearer token (example in curl):\n\n\t-H "Authorization: Bearer <your-token>"\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
    })
    .input(
      type({
        'age_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AgeOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on the age of individuals in an image.'),
          ),
        ),
        'artists?': type('string | null').describe(
          'Search for images by specific artists (free-text, comma-separated list of artists).',
        ),
        'collection_codes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
              ),
          ),
        ),
        'collections_filter_type?': CollectionsFilterTypeSchema,
        'compositions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CompositionsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on image composition.'),
          ),
        ),
        'date_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
          ),
        'date_to?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
          ),
        'download_product?': type('string | null').describe(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
        'editorial_segments?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialSegmentContractSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only events with a matching editorial segment.'),
          ),
        ),
        'embed_content_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Restrict search results to embeddable images. The default is false.'),
        'ethnicity?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EthnicityFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter search results based on the ethnicity of individuals in an image.'),
          ),
        ),
        'event_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe('Filter based on specific events'),
          ),
        ),
        'exclude_keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialImagesFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              ),
          ),
        ),
        'file_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SearchFileTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only images having a specific file type.'),
          ),
        ),
        'graphical_styles?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialGraphicalStyleSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on graphical style of the image.'),
          ),
        ),
        'graphical_styles_filter_type?': GraphicalStylesFilterTypeSchema,
        'include_related_searches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        'keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'minimum_size?': TeeShirtSizeSchema,
        'number_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(NumberOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on the number of people in the image.'),
          ),
        ),
        'orientations?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageOrientationRequestSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only images with selected aspect ratios.'),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1).'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        'phrase?': type('string | null').describe('Search images using a search phrase.'),
        'sort_order?': SortOrderSchema,
        'specific_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Return only images associated with specific people (using a comma-delimited list).',
              ),
          ),
        ),
        'minimum_quality_rank?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
            ),
        ),
        'facet_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialImageSearchFacetsFieldsSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              ),
          ),
        ),
        'include_facets?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
        ),
        'facet_max_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
      }),
    )
    .output(EditorialImageSearchResultsSchema),
  getV3SearchVideosCreative: oc
    .route({
      method: 'GET',
      path: '/v3/search/videos/creative',
      tags: ['Search'],
      summary: 'Search for creative videos',
      description:
        'Use this endpoint to search premium stock video, from archival film to contemporary 4K and HD footage.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without\nbeing logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only \nassets that you have a license to use, you need to also include an authorization token in the header of your request.\nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search\nresponse results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family", \n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family", \n\t\t"call_for_image",\n        "caption", \n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name", \n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "era",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result \nset when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
    })
    .input(
      type({
        'age_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AgeOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Provides filtering according to the age of individuals in a video.'),
          ),
        ),
        'artists?': type('string | null').describe(
          'Search for videos by specific artists (free-text, comma-separated list of artists).',
        ),
        'aspect_ratios?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoAspectRatioFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Search for videos by specific aspect ratios.'),
          ),
        ),
        'collection_codes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe('Provides filtering by collection code.'),
          ),
        ),
        'collections_filter_type?': CollectionsFilterTypeSchema,
        'compositions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CompositionsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on video composition.'),
          ),
        ),
        'download_product?': type('string | null').describe(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
        'exclude_nudity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Excludes videos containing nudity. The default is false.'),
        'exclude_editorial_use_only?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            ),
        ),
        'exclude_keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreativeVideosFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
        'format_available?': VideoFormatsRequestSchema,
        'frame_rates?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoFrameRatesSchema).array(),
              ),
            )
              .or('null')
              .describe('Provides filtering by video frame rate (frames/second).'),
          ),
        ),
        'image_techniques?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageTechniquesFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on image technique.'),
          ),
        ),
        'include_related_searches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        'keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'license_models?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(LicenseModelVideoRequestSchema).array(),
              ),
            )
              .or('null')
              .describe('Specifies the video licensing model(s).'),
          ),
        ),
        'orientations?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoOrientationRequestSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only videos with selected orientations.'),
          ),
        ),
        'min_clip_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Provides filtering by minimum length of video clip, in seconds'),
        'max_clip_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Provides filtering by maximum length of video, in seconds'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
        'phrase?': type('string | null').describe('Free-text search query.'),
        'safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          ),
        'sort_order?': CreativeVideoSortOrderSchema,
        'release_status?': ReleaseStatusSchema,
        'facet_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreateVideoSearchFacetsFieldsSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              ),
          ),
        ),
        'facet_max_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
        'include_facets?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
        ),
        'viewpoints?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ViewpointsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on viewpoint.'),
          ),
        ),
      }),
    )
    .output(CreativeVideoSearchResultsSchema),
  getV3SearchVideosCreativeByImage: oc
    .route({
      method: 'GET',
      path: '/v3/search/videos/creative/by-image',
      tags: ['Search'],
      summary: 'Search for creative videos based on url',
      description:
        "Search for **similar creative videos** by passing an `image_url` to an uploaded image/frame grab from a video OR an `asset_id` of an asset in our catalog.  All responses will have the `exclude_nudity` filter automatically applied.\n\n## Searching by URL\n\nBefore calling the search by image endpoint, an image or frame grab in JPEG format must be uploaded to `https://api.gettyimages.com/v3/search/by-image/uploads/{CLIENT_IMAGE.jpg}`, where the client defines the `{CLIENT_IMAGE.jpg}` portion of the URL.\n\nFor example, using cURL:\n\n``` sh\ncurl -i -X PUT https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg -H 'Content-Type: image/jpeg' -H 'Api-Key: API_KEY' --data-binary \"@testimage.jpg\"\n```\n\nOnce the image has been uploaded, use the full URL in the `image_url` parameter, e.g. `image_url=https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg`.\n\n- Uploaded files must be 10MB or smaller\n- Uploads to the same URL will overwrite each other, so ensure that the client application is handling naming uniqueness appropriately.\n- Uploads expire after 24 hours.\n- Uploads and searches must be performed using the _same_ API Key.\n\n## Searching by asset id\n\nWhen searching by `asset_id`, any image or video asset id in the Getty/iStock catalog can be used as the source for similar videos.\n",
      successDescription: 'Success',
    })
    .input(
      type({
        'asset_id?': type('string | null').describe(
          'Specifies the Getty video id to use in the search.',
        ),
        'exclude_editorial_use_only?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            ),
        ),
        'facet_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreateVideoSearchFacetsFieldsSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
              ),
          ),
        ),
        'facet_max_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CreativeVideosFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
        'image_url?': type('string | null').describe(
          'Specifies the location of the image to use in the search.',
        ),
        'include_facets?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Request results starting at a page number (default is 1).'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
        'product_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
              ),
          ),
        ),
      }),
    )
    .output(CreativeVideoSearchResultsSchema),
  getV3SearchVideosEditorial: oc
    .route({
      method: 'GET',
      path: '/v3/search/videos/editorial',
      tags: ['Search'],
      summary: 'Search for editorial videos',
      description:
        'Use this endpoint to search current and archival video clips of celebrities, newsmakers, and events.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family", \n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family", \n\t\t"call_for_image",\n        "caption", \n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name", \n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
    })
    .input(
      type({
        'age_of_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AgeOfPeopleFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Provides filtering according to the age of individuals in a video.'),
          ),
        ),
        'artists?': type('string | null').describe(
          'Search for videos by specific artists (free-text, comma-separated list of artists).',
        ),
        'aspect_ratios?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoAspectRatioFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Search for videos by specific aspect ratios.'),
          ),
        ),
        'collection_codes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe('Provides filtering by collection code.'),
          ),
        ),
        'collections_filter_type?': CollectionsFilterTypeSchema,
        'compositions?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(CompositionsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on video composition.'),
          ),
        ),
        'download_product?': type('string | null').describe(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
        'editorial_video_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialVideoTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Allows filtering by types of video.'),
          ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialVideosFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
        'format_available?': VideoFormatsRequestSchema,
        'frame_rates?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoFrameRatesSchema).array(),
              ),
            )
              .or('null')
              .describe('Provides filtering by video frame rate (frames/second).'),
          ),
        ),
        'image_techniques?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ImageTechniquesFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on image technique.'),
          ),
        ),
        'include_related_searches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        'keyword_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                ).array(),
              ),
            )
              .or('null')
              .describe(
                'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
              ),
          ),
        ),
        'min_clip_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Provides filtering by minimum length of video clip, in seconds'),
        'max_clip_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Provides filtering by maximum length of video clip, in seconds'),
        'orientations?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoOrientationRequestSchema).array(),
              ),
            )
              .or('null')
              .describe('Return only videos with selected orientations.'),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
        'phrase?': type('string | null').describe('Free-text search query.'),
        'sort_order?': SortOrderSchema,
        'specific_people?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe("Allows filtering by specific peoples' names."),
          ),
        ),
        'release_status?': ReleaseStatusSchema,
        'facet_fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EditorialVideoSearchFacetsFieldsSchema).array(),
              ),
            )
              .or('null')
              .describe(
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              ),
          ),
        ),
        'include_facets?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
        ),
        'facet_max_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
        'viewpoints?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(ViewpointsFilterTypeSchema).array(),
              ),
            )
              .or('null')
              .describe('Filter based on viewpoint.'),
          ),
        ),
      }),
    )
    .output(EditorialVideoSearchResultsSchema),
  putV3UsageBatchesId: oc
    .route({
      method: 'PUT',
      path: '/v3/usage-batches/{id}',
      tags: ['Usage'],
      summary: 'Report usage of assets via a batch format.',
      description:
        "# Report Usage\n\nUse this endpoint to report the usages of a set of assets. The count of assets submitted in a single batch to this endpoint is limited to 1000. Note that all asset Ids specified must be valid or the operation will fail causing no usages to be recorded. In this case, you will need to remove the invalid asset Ids from the query request and re-submit the query.\n\n##  Quickstart\n\nYou'll need an API key and a [Resource Owner Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\nPlease see our [Getting Started](http://developers.gettyimages.com/en/getting-started.html) page for more information on how to sign up for an API key. \n\n_Note_: Date of use can be in any unambiguous date format.\n",
      successStatus: 201,
      successDescription: 'Success - All usages reported were successfully recorded.',
    })
    .input(
      type({
        id: type('string | null').describe(
          'Specifies a unique batch transaction id to identify the report.',
        ),
        'asset_usages?': type(type(AssetUsageSchema).array())
          .or('null')
          .describe(
            'Identifies the list of asset id, usage count and date of usage combinations to record.',
          ),
      }),
    )
    .output(ReportUsageBatchResponseSchema),
  getV3Videos: oc
    .route({
      method: 'GET',
      path: '/v3/videos',
      tags: ['Videos'],
      summary: 'Get metadata for multiple videos by supplying multiple video ids',
      description:
        'Use this endpoint to return detailed video metadata for all the specified video ids.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n      {\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ],\n        "key_frames": [\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            }\n        ]\n      }\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
    })
    .input(
      type({
        'ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            )
              .or('null')
              .describe(
                'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
              ),
          ),
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
      }),
    ),
  getV3VideosId: oc
    .route({
      method: 'GET',
      path: '/v3/videos/{id}',
      tags: ['Videos'],
      summary: 'Get metadata for a single video by supplying one video id',
      description:
        'Use this endpoint to return detailed video metadata for the specified video id.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "display_sizes": [\n        {\n            "is_watermarked": <boolean>,\n            "name": "comp",\n            "uri": "<link>"\n        },\n        {\n            "is_watermarked": <boolean>,\n            "name": "preview",\n            "uri": "<link>"\n        },\n        {\n            "is_watermarked": <boolean>,\n            "name": "thumb",\n            "uri": "<link>"\n        }\n    ],\n    "key_frames": [\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        }\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
    })
    .input(
      type({
        id: type('string | null').describe(
          'A video id. For more than one video please use the /v3/video endpoint.',
        ),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(VideoDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
      }),
    ),
  getV3VideosIdDownloadhistory: oc
    .route({
      method: 'GET',
      path: '/v3/videos/{id}/downloadhistory',
      tags: ['Videos'],
      summary: "Returns information about a customer's download history for a specific asset",
    })
    .input(
      type({
        id: type('string | null').describe('A video id.'),
        'company_downloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
      }),
    )
    .output(AssetDownloadHistoryResultsSchema),
  getV3VideosIdSameSeries: oc
    .route({
      method: 'GET',
      path: '/v3/videos/{id}/same-series',
      tags: ['Videos'],
      summary: 'Retrieve creative videos from the same series',
      description:
        'This endpoint will provide the list of videos, if any exist, from the same series as the specified creative asset id. These images are typically from the same photo shoot. This functionality will not work for editorial assets.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
    })
    .input(
      type({
        id: type('string | null').describe('Identifies an existing video'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AssociatedVideoDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      }),
    ),
  getV3VideosIdSimilar: oc
    .route({
      method: 'GET',
      path: '/v3/videos/{id}/similar',
      tags: ['Videos'],
      summary: 'Retrieve similar videos',
      description:
        'This endpoint will provide a list of videos that are similar to the specified asset id.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
    })
    .input(
      type({
        id: type('string | null').describe('A video id.'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AssociatedVideoDetailFieldValuesSchema).array(),
              ),
            )
              .or('null')
              .describe(
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              ),
          ),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Identifies page to return. Default is 1.'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      }),
    ),
}
