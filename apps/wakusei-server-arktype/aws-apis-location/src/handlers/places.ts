import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CountryCodeSchema,
  CreatePlaceIndexResponseSchema,
  DeletePlaceIndexResponseSchema,
  DescribePlaceIndexResponseSchema,
  DoubleSchema,
  GetPlaceResponseSchema,
  IntendedUseSchema,
  ListPlaceIndexesResponseSchema,
  SearchPlaceIndexForPositionResponseSchema,
  SearchPlaceIndexForSuggestionsResponseSchema,
  SearchPlaceIndexForTextResponseSchema,
  TagValueSchema,
  UpdatePlaceIndexResponseSchema,
} from '../components'

export const postPlacesV0Indexes = os
  .route({
    method: 'POST',
    path: '/places/v0/indexes',
    description:
      '<p>Creates a place index resource in your Amazon Web Services account. Use a place index resource to geocode addresses and other text queries by using the <code>SearchPlaceIndexForText</code> operation, and reverse geocode coordinates by using the <code>SearchPlaceIndexForPosition</code> operation, and enable autosuggestions by using the <code>SearchPlaceIndexForSuggestions</code> operation.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      DataSource: type('string').describe(
        '<p>Specifies the geospatial data provider for the new place index.</p> <note> <p>This field is case-sensitive. Enter the valid values as shown. For example, entering <code>HERE</code> returns an error.</p> </note> <p>Valid values include:</p> <ul> <li> <p> <code>Esri</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/esri.html">Esri</a>\'s coverage in your region of interest, see <a href="https://developers.arcgis.com/rest/geocode/api-reference/geocode-coverage.htm">Esri details on geocoding coverage</a>.</p> </li> <li> <p> <code>Grab</code> – Grab provides place index functionality for Southeast Asia. For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html">GrabMaps</a>\' coverage, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/grab.html#grab-coverage-area">GrabMaps countries and areas covered</a>.</p> </li> <li> <p> <code>Here</code> – For additional information about <a href="https://docs.aws.amazon.com/location/latest/developerguide/HERE.html">HERE Technologies</a>\' coverage in your region of interest, see <a href="https://developer.here.com/documentation/geocoder/dev_guide/topics/coverage-geocoder.html">HERE details on goecoding coverage</a>.</p> <important> <p>If you specify HERE Technologies (<code>Here</code>) as the data provider, you may not <a href="https://docs.aws.amazon.com/location-places/latest/APIReference/API_DataSourceConfiguration.html">store results</a> for locations in Japan. For more information, see the <a href="http://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> for Amazon Location Service.</p> </important> </li> </ul> <p>For additional information , see <a href="https://docs.aws.amazon.com/location/latest/developerguide/what-is-data-provider.html">Data providers</a> on the <i>Amazon Location Service Developer Guide</i>.</p>',
      ),
      'DataSourceConfiguration?': type({
        'IntendedUse?': type(IntendedUseSchema).and(
          type('unknown').describe(
            "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
          ),
        ),
      }).describe(
        '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
      ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The optional description for the place index resource.'),
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The name of the place index resource. </p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_).</p> </li> <li> <p>Must be a unique place index resource name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExamplePlaceIndex</code>.</p> </li> </ul>',
        ),
      'PricingPlan?': type(
        "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
      ).describe(
        'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>Applies one or more tags to the place index resource. A tag is a key-value pair that helps you manage, identify, search, and filter your resources.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource.</p> </li> <li> <p>Each tag key must be unique and must have exactly one associated value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8.</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8.</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @</p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      ),
    }),
  )
  .output(CreatePlaceIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesV0IndexesIndexName = os
  .route({
    method: 'GET',
    path: '/places/v0/indexes/{IndexName}',
    description: 'Retrieves the place index resource details.',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DescribePlaceIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlacesV0IndexesIndexName = os
  .route({
    method: 'DELETE',
    path: '/places/v0/indexes/{IndexName}',
    description:
      '<p>Deletes a place index resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(DeletePlaceIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlacesV0IndexesIndexName = os
  .route({
    method: 'PATCH',
    path: '/places/v0/indexes/{IndexName}',
    description: 'Updates the specified properties of a given place index resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'DataSourceConfiguration?': type({
        'IntendedUse?': type(IntendedUseSchema).and(
          type('unknown').describe(
            "<p>Specifies how the results of an operation will be stored by the caller. </p> <p>Valid values include:</p> <ul> <li> <p> <code>SingleUse</code> specifies that the results won't be stored. </p> </li> <li> <p> <code>Storage</code> specifies that the result can be cached or stored in a database.</p> </li> </ul> <p>Default value: <code>SingleUse</code> </p>",
          ),
        ),
      }).describe(
        '<p>Specifies the data storage option chosen for requesting Places.</p> <important> <p>When using Amazon Location Places:</p> <ul> <li> <p>If using HERE Technologies as a data provider, you can\'t store results for locations in Japan by setting <code>IntendedUse</code> to <code>Storage</code>. parameter.</p> </li> <li> <p>Under the <code>MobileAssetTracking</code> or <code>MobilAssetManagement</code> pricing plan, you can\'t store results from your place index resources by setting <code>IntendedUse</code> to <code>Storage</code>. This returns a validation exception error.</p> </li> </ul> <p>For more information, see the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a> for Amazon Location Service.</p> </important>',
      ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Updates the description for the place index resource.'),
      'PricingPlan?': type(
        "'RequestBasedUsage' | 'MobileAssetTracking' | 'MobileAssetManagement'",
      ).describe(
        'No longer used. If included, the only allowed value is <code>RequestBasedUsage</code>.',
      ),
    }),
  )
  .output(UpdatePlaceIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesV0IndexesIndexNamePlacesPlaceId = os
  .route({
    method: 'GET',
    path: '/places/v0/indexes/{IndexName}/places/{PlaceId}',
    description:
      '<p>Finds a place by its unique ID. A <code>PlaceId</code> is returned by other search operations.</p> <note> <p>A PlaceId is valid only if all of the following are the same in the original search request and the call to <code>GetPlace</code>.</p> <ul> <li> <p>Customer Amazon Web Services account</p> </li> <li> <p>Amazon Web Services Region</p> </li> <li> <p>Data provider specified in the place index resource</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      PlaceId: type('string'),
      'language?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
    }),
  )
  .output(GetPlaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlacesV0ListIndexes = os
  .route({
    method: 'POST',
    path: '/places/v0/list-indexes',
    description: 'Lists place index resources in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListPlaceIndexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlacesV0IndexesIndexNameSearchPosition = os
  .route({
    method: 'POST',
    path: '/places/v0/indexes/{IndexName}/search/position',
    description:
      'Reverse geocodes a given coordinate and returns a legible address. Allows you to search for Places or points of interest near a given position.',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'Language?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for a location around Athens, Greece, with the <code>language</code> parameter set to <code>en</code>. The <code>city</code> in the results will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the <code>city</code> in the results will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        '<p>An optional parameter. The maximum number of results returned per request.</p> <p>Default value: <code>50</code> </p>',
      ),
      Position: type(type(DoubleSchema).array())
        .and(type('unknown[] == 2'))
        .describe(
          '<p>Specifies the longitude and latitude of the position to query.</p> <p> This parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents a position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p>',
        ),
    }),
  )
  .output(SearchPlaceIndexForPositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlacesV0IndexesIndexNameSearchSuggestions = os
  .route({
    method: 'POST',
    path: '/places/v0/indexes/{IndexName}/search/suggestions',
    description:
      '<p>Generates suggestions for addresses and points of interest based on partial or misspelled free-form text. This operation is also known as autocomplete, autosuggest, or fuzzy matching.</p> <p>Optional parameters let you narrow your search results by bounding box or country, or bias your search toward a specific position on the globe.</p> <note> <p>You can search for suggested place names near a specified position by using <code>BiasPosition</code>, or filter results within a bounding box by using <code>FilterBBox</code>. These parameters are mutually exclusive; using both <code>BiasPosition</code> and <code>FilterBBox</code> in the same command returns an error.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'BiasPosition?': type(type(DoubleSchema).array())
        .and(type('unknown[] == 2'))
        .describe(
          '<p>An optional parameter that indicates a preference for place suggestions that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      'FilterBBox?': type(type(DoubleSchema).array())
        .and(type('unknown[] == 4'))
        .describe(
          '<p>An optional parameter that limits the search results by returning only suggestions within a specified bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      'FilterCountries?': type(type(CountryCodeSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          '<p>An optional parameter that limits the search results by returning only suggestions within the provided list of countries.</p> <ul> <li> <p>Use the <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country code. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        ),
      'Language?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Gr</code> to get suggestions with the <code>language</code> parameter set to <code>en</code>. The results found will most likely be returned as <code>Athens, Greece</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα, Ελλάδα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 15').describe(
        '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>5</code> </p>',
      ),
      Text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The free-form partial text to use to generate place suggestions. For example, <code>eiffel tow</code>.',
        ),
    }),
  )
  .output(SearchPlaceIndexForSuggestionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlacesV0IndexesIndexNameSearchText = os
  .route({
    method: 'POST',
    path: '/places/v0/indexes/{IndexName}/search/text',
    description:
      '<p>Geocodes free-form text, such as an address, name, city, or region to allow you to search for Places or points of interest. </p> <p>Optional parameters let you narrow your search results by bounding box or country, or bias your search toward a specific position on the globe.</p> <note> <p>You can search for places near a given position using <code>BiasPosition</code>, or filter results within a bounding box using <code>FilterBBox</code>. Providing both parameters simultaneously returns an error.</p> </note> <p>Search results are returned in order of highest to lowest relevance.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      IndexName: type('string')
        .and(/^[-._\w]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'BiasPosition?': type(type(DoubleSchema).array())
        .and(type('unknown[] == 2'))
        .describe(
          '<p>An optional parameter that indicates a preference for places that are closer to a specified position.</p> <p> If provided, this parameter must contain a pair of numbers. The first number represents the X coordinate, or longitude; the second number represents the Y coordinate, or latitude.</p> <p>For example, <code>[-123.1174, 49.2847]</code> represents the position with longitude <code>-123.1174</code> and latitude <code>49.2847</code>.</p> <note> <p> <code>BiasPosition</code> and <code>FilterBBox</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      'FilterBBox?': type(type(DoubleSchema).array())
        .and(type('unknown[] == 4'))
        .describe(
          '<p>An optional parameter that limits the search results by returning only places that are within the provided bounding box.</p> <p> If provided, this parameter must contain a total of four consecutive numbers in two pairs. The first pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the southwest corner of the bounding box; the second pair of numbers represents the X and Y coordinates (longitude and latitude, respectively) of the northeast corner of the bounding box.</p> <p>For example, <code>[-12.7935, -37.4835, -12.0684, -36.9542]</code> represents a bounding box where the southwest corner has longitude <code>-12.7935</code> and latitude <code>-37.4835</code>, and the northeast corner has longitude <code>-12.0684</code> and latitude <code>-36.9542</code>.</p> <note> <p> <code>FilterBBox</code> and <code>BiasPosition</code> are mutually exclusive. Specifying both options results in an error. </p> </note>',
        ),
      'FilterCountries?': type(type(CountryCodeSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          '<p>An optional parameter that limits the search results by returning only places that are in a specified list of countries.</p> <ul> <li> <p>Valid values include <a href="https://www.iso.org/iso-3166-country-codes.html">ISO 3166</a> 3-digit country codes. For example, Australia uses three upper-case characters: <code>AUS</code>.</p> </li> </ul>',
        ),
      'Language?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          '<p>The preferred language used to return results. The value must be a valid <a href="https://tools.ietf.org/search/bcp47">BCP 47</a> language tag, for example, <code>en</code> for English.</p> <p>This setting affects the languages used in the results, but not the results themselves. If no language is specified, or not supported for a particular result, the partner automatically chooses a language for the result.</p> <p>For an example, we\'ll use the Greek language. You search for <code>Athens, Greece</code>, with the <code>language</code> parameter set to <code>en</code>. The result found will most likely be returned as <code>Athens</code>.</p> <p>If you set the <code>language</code> parameter to <code>el</code>, for Greek, then the result found will more likely be returned as <code>Αθήνα</code>.</p> <p>If the data provider does not have a value for Greek, the result will be in a language that the provider does support.</p>',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        '<p>An optional parameter. The maximum number of results returned per request. </p> <p>The default: <code>50</code> </p>',
      ),
      Text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The address, name, city, or region to be used in the search in free-form text format. For example, <code>123 Any Street</code>.',
        ),
    }),
  )
  .output(SearchPlaceIndexForTextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
