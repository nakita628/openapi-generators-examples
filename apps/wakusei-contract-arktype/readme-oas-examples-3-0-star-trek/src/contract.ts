import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnimalBaseResponseSchema,
  AnimalFullResponseSchema,
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
  BookBaseResponseSchema,
  BookCollectionBaseResponseSchema,
  BookCollectionFullResponseSchema,
  BookFullResponseSchema,
  BookSeriesBaseResponseSchema,
  BookSeriesFullResponseSchema,
  CharacterBaseResponseSchema,
  CharacterFullResponseSchema,
  ComicCollectionBaseResponseSchema,
  ComicCollectionFullResponseSchema,
  ComicSeriesBaseResponseSchema,
  ComicSeriesFullResponseSchema,
  ComicStripBaseResponseSchema,
  ComicStripFullResponseSchema,
  ComicsBaseResponseSchema,
  ComicsFullResponseSchema,
  CompanyBaseResponseSchema,
  CompanyFullResponseSchema,
  ConflictBaseResponseSchema,
  ConflictFullResponseSchema,
  ElementBaseResponseSchema,
  ElementFullResponseSchema,
  EpisodeBaseResponseSchema,
  EpisodeFullResponseSchema,
  FoodBaseResponseSchema,
  FoodFullResponseSchema,
  LiteratureBaseResponseSchema,
  LiteratureFullResponseSchema,
  LocationBaseResponseSchema,
  LocationFullResponseSchema,
  MagazineBaseResponseSchema,
  MagazineFullResponseSchema,
  MagazineSeriesBaseResponseSchema,
  MagazineSeriesFullResponseSchema,
  MaterialBaseResponseSchema,
  MaterialFullResponseSchema,
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullResponseSchema,
  MovieBaseResponseSchema,
  MovieFullResponseSchema,
  OccupationBaseResponseSchema,
  OccupationFullResponseSchema,
  OrganizationBaseResponseSchema,
  OrganizationFullResponseSchema,
  PerformerBaseResponseSchema,
  PerformerFullResponseSchema,
  SeasonBaseResponseSchema,
  SeasonFullResponseSchema,
  SeriesBaseResponseSchema,
  SeriesFullResponseSchema,
  SoundtrackBaseResponseSchema,
  SoundtrackFullResponseSchema,
  SpacecraftBaseResponseSchema,
  SpacecraftClassBaseResponseSchema,
  SpacecraftClassFullResponseSchema,
  SpacecraftFullResponseSchema,
  SpeciesBaseResponseSchema,
  SpeciesFullResponseSchema,
  StaffBaseResponseSchema,
  StaffFullResponseSchema,
  TechnologyBaseResponseSchema,
  TechnologyFullResponseSchema,
  TitleBaseResponseSchema,
  TitleFullResponseSchema,
  TradingCardBaseResponseSchema,
  TradingCardDeckBaseResponseSchema,
  TradingCardDeckFullResponseSchema,
  TradingCardFullResponseSchema,
  TradingCardSetBaseResponseSchema,
  TradingCardSetFullResponseSchema,
  VideoGameBaseResponseSchema,
  VideoGameFullResponseSchema,
  VideoReleaseBaseResponseSchema,
  VideoReleaseFullResponseSchema,
  WeaponBaseResponseSchema,
  WeaponFullResponseSchema,
} from './components'

export const contract = {
  getAnimal: oc
    .route({
      method: 'GET',
      path: '/animal',
      tags: ['Animal'],
      description: 'Retrival of a single animal',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(AnimalFullResponseSchema),
  getAnimalSearch: oc
    .route({
      method: 'GET',
      path: '/animal/search',
      tags: ['Animal'],
      description: 'Pagination over animals',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(AnimalBaseResponseSchema),
  postAnimalSearch: oc
    .route({
      method: 'POST',
      path: '/animal/search',
      tags: ['Animal'],
      description: 'Searching animals',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(AnimalBaseResponseSchema),
  getAstronomicalObject: oc
    .route({
      method: 'GET',
      path: '/astronomicalObject',
      tags: ['AstronomicalObject'],
      description: 'Retrival of a single astronomical object',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(AstronomicalObjectFullResponseSchema),
  getAstronomicalObjectSearch: oc
    .route({
      method: 'GET',
      path: '/astronomicalObject/search',
      tags: ['AstronomicalObject'],
      description: 'Pagination over astronomical objects',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(AstronomicalObjectBaseResponseSchema),
  postAstronomicalObjectSearch: oc
    .route({
      method: 'POST',
      path: '/astronomicalObject/search',
      tags: ['AstronomicalObject'],
      description: 'Searching astronomical objects',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(AstronomicalObjectBaseResponseSchema),
  getBook: oc
    .route({
      method: 'GET',
      path: '/book',
      tags: ['Book'],
      description: 'Retrival of a single book',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(BookFullResponseSchema),
  getBookSearch: oc
    .route({
      method: 'GET',
      path: '/book/search',
      tags: ['Book'],
      description: 'Pagination over books',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(BookBaseResponseSchema),
  postBookSearch: oc
    .route({ method: 'POST', path: '/book/search', tags: ['Book'], description: 'Searching books' })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(BookBaseResponseSchema),
  getBookCollection: oc
    .route({
      method: 'GET',
      path: '/bookCollection',
      tags: ['BookCollection'],
      description: 'Retrival of a single book collection',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(BookCollectionFullResponseSchema),
  getBookCollectionSearch: oc
    .route({
      method: 'GET',
      path: '/bookCollection/search',
      tags: ['BookCollection'],
      description: 'Pagination over book collections',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(BookCollectionBaseResponseSchema),
  postBookCollectionSearch: oc
    .route({
      method: 'POST',
      path: '/bookCollection/search',
      tags: ['BookCollection'],
      description: 'Searching book collections',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(BookCollectionBaseResponseSchema),
  getBookSeries: oc
    .route({
      method: 'GET',
      path: '/bookSeries',
      tags: ['BookSeries'],
      description: 'Retrival of a single book series',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(BookSeriesFullResponseSchema),
  getBookSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/bookSeries/search',
      tags: ['BookSeries'],
      description: 'Pagination over book series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(BookSeriesBaseResponseSchema),
  postBookSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/bookSeries/search',
      tags: ['BookSeries'],
      description: 'Searching book series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(BookSeriesBaseResponseSchema),
  getCharacter: oc
    .route({
      method: 'GET',
      path: '/character',
      tags: ['Character'],
      description: 'Retrival of a single character',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(CharacterFullResponseSchema),
  getCharacterSearch: oc
    .route({
      method: 'GET',
      path: '/character/search',
      tags: ['Character'],
      description: 'Pagination over characters',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(CharacterBaseResponseSchema),
  postCharacterSearch: oc
    .route({
      method: 'POST',
      path: '/character/search',
      tags: ['Character'],
      description: 'Searching characters',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(CharacterBaseResponseSchema),
  getComics: oc
    .route({
      method: 'GET',
      path: '/comics',
      tags: ['Comics'],
      description: 'Retrival of a single comics',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(ComicsFullResponseSchema),
  getComicsSearch: oc
    .route({
      method: 'GET',
      path: '/comics/search',
      tags: ['Comics'],
      description: 'Pagination over comics',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicsBaseResponseSchema),
  postComicsSearch: oc
    .route({
      method: 'POST',
      path: '/comics/search',
      tags: ['Comics'],
      description: 'Searching comics',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicsBaseResponseSchema),
  getComicCollection: oc
    .route({
      method: 'GET',
      path: '/comicCollection',
      tags: ['ComicCollection'],
      description: 'Retrival of a single comic collection',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(ComicCollectionFullResponseSchema),
  getComicCollectionSearch: oc
    .route({
      method: 'GET',
      path: '/comicCollection/search',
      tags: ['ComicCollection'],
      description: 'Pagination over comic collections',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicCollectionBaseResponseSchema),
  postComicCollectionSearch: oc
    .route({
      method: 'POST',
      path: '/comicCollection/search',
      tags: ['ComicCollection'],
      description: 'Searching comic collections',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicCollectionBaseResponseSchema),
  getComicSeries: oc
    .route({
      method: 'GET',
      path: '/comicSeries',
      tags: ['ComicSeries'],
      description: 'Retrival of a single comic series',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(ComicSeriesFullResponseSchema),
  getComicSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/comicSeries/search',
      tags: ['ComicSeries'],
      description: 'Pagination over comic series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicSeriesBaseResponseSchema),
  postComicSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/comicSeries/search',
      tags: ['ComicSeries'],
      description: 'Searching comic series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicSeriesBaseResponseSchema),
  getComicStrip: oc
    .route({
      method: 'GET',
      path: '/comicStrip',
      tags: ['ComicStrip'],
      description: 'Retrival of a single comic strip',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(ComicStripFullResponseSchema),
  getComicStripSearch: oc
    .route({
      method: 'GET',
      path: '/comicStrip/search',
      tags: ['ComicStrip'],
      description: 'Pagination over comic strips',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicStripBaseResponseSchema),
  postComicStripSearch: oc
    .route({
      method: 'POST',
      path: '/comicStrip/search',
      tags: ['ComicStrip'],
      description: 'Searching comic strips',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(ComicStripBaseResponseSchema),
  getCompany: oc
    .route({
      method: 'GET',
      path: '/company',
      tags: ['Company'],
      description: 'Retrival of a single company',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(CompanyFullResponseSchema),
  getCompanySearch: oc
    .route({
      method: 'GET',
      path: '/company/search',
      tags: ['Company'],
      description: 'Pagination over companies',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(CompanyBaseResponseSchema),
  postCompanySearch: oc
    .route({
      method: 'POST',
      path: '/company/search',
      tags: ['Company'],
      description: 'Searching companies',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(CompanyBaseResponseSchema),
  getConflict: oc
    .route({
      method: 'GET',
      path: '/conflict',
      tags: ['Conflict'],
      description: 'Retrival of a single conflict',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(ConflictFullResponseSchema),
  getConflictSearch: oc
    .route({
      method: 'GET',
      path: '/conflict/search',
      tags: ['Conflict'],
      description: 'Pagination over conflicts',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(ConflictBaseResponseSchema),
  postConflictSearch: oc
    .route({
      method: 'POST',
      path: '/conflict/search',
      tags: ['Conflict'],
      description: 'Searching conflicts',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(ConflictBaseResponseSchema),
  getElement: oc
    .route({
      method: 'GET',
      path: '/element',
      tags: ['Element'],
      description: 'Retrival of a single element',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(ElementFullResponseSchema),
  getElementSearch: oc
    .route({
      method: 'GET',
      path: '/element/search',
      tags: ['Element'],
      description: 'Pagination over elements',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(ElementBaseResponseSchema),
  postElementSearch: oc
    .route({
      method: 'POST',
      path: '/element/search',
      tags: ['Element'],
      description: 'Searching elements',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(ElementBaseResponseSchema),
  getEpisode: oc
    .route({
      method: 'GET',
      path: '/episode',
      tags: ['Episode'],
      description: 'Retrival of a single episode',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(EpisodeFullResponseSchema),
  getEpisodeSearch: oc
    .route({
      method: 'GET',
      path: '/episode/search',
      tags: ['Episode'],
      description: 'Pagination over episodes',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(EpisodeBaseResponseSchema),
  postEpisodeSearch: oc
    .route({
      method: 'POST',
      path: '/episode/search',
      tags: ['Episode'],
      description: 'Searching episodes',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(EpisodeBaseResponseSchema),
  getFood: oc
    .route({
      method: 'GET',
      path: '/food',
      tags: ['Food'],
      description: 'Retrival of a single food',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(FoodFullResponseSchema),
  getFoodSearch: oc
    .route({
      method: 'GET',
      path: '/food/search',
      tags: ['Food'],
      description: 'Pagination over foods',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(FoodBaseResponseSchema),
  postFoodSearch: oc
    .route({ method: 'POST', path: '/food/search', tags: ['Food'], description: 'Searching foods' })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(FoodBaseResponseSchema),
  getLiterature: oc
    .route({
      method: 'GET',
      path: '/literature',
      tags: ['Literature'],
      description: 'Retrival of a single literature',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(LiteratureFullResponseSchema),
  getLiteratureSearch: oc
    .route({
      method: 'GET',
      path: '/literature/search',
      tags: ['Literature'],
      description: 'Pagination over literature',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(LiteratureBaseResponseSchema),
  postLiteratureSearch: oc
    .route({
      method: 'POST',
      path: '/literature/search',
      tags: ['Literature'],
      description: 'Searching literature',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(LiteratureBaseResponseSchema),
  getLocation: oc
    .route({
      method: 'GET',
      path: '/location',
      tags: ['Location'],
      description: 'Retrival of a single location',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(LocationFullResponseSchema),
  getLocationSearch: oc
    .route({
      method: 'GET',
      path: '/location/search',
      tags: ['Location'],
      description: 'Pagination over locations',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(LocationBaseResponseSchema),
  postLocationSearch: oc
    .route({
      method: 'POST',
      path: '/location/search',
      tags: ['Location'],
      description: 'Searching locations',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(LocationBaseResponseSchema),
  getMagazine: oc
    .route({
      method: 'GET',
      path: '/magazine',
      tags: ['Magazine'],
      description: 'Retrival of a single magazine',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(MagazineFullResponseSchema),
  getMagazineSearch: oc
    .route({
      method: 'GET',
      path: '/magazine/search',
      tags: ['Magazine'],
      description: 'Pagination over magazines',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(MagazineBaseResponseSchema),
  postMagazineSearch: oc
    .route({
      method: 'POST',
      path: '/magazine/search',
      tags: ['Magazine'],
      description: 'Searching magazines',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(MagazineBaseResponseSchema),
  getMagazineSeries: oc
    .route({
      method: 'GET',
      path: '/magazineSeries',
      tags: ['MagazineSeries'],
      description: 'Retrival of a single magazine series',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(MagazineSeriesFullResponseSchema),
  getMagazineSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/magazineSeries/search',
      tags: ['MagazineSeries'],
      description: 'Pagination over magazine series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(MagazineSeriesBaseResponseSchema),
  postMagazineSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/magazineSeries/search',
      tags: ['MagazineSeries'],
      description: 'Searching magazine series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(MagazineSeriesBaseResponseSchema),
  getMaterial: oc
    .route({
      method: 'GET',
      path: '/material',
      tags: ['Material'],
      description: 'Retrival of a single material',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(MaterialFullResponseSchema),
  getMaterialSearch: oc
    .route({
      method: 'GET',
      path: '/material/search',
      tags: ['Material'],
      description: 'Pagination over materials',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(MaterialBaseResponseSchema),
  postMaterialSearch: oc
    .route({
      method: 'POST',
      path: '/material/search',
      tags: ['Material'],
      description: 'Searching materials',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(MaterialBaseResponseSchema),
  getMedicalCondition: oc
    .route({
      method: 'GET',
      path: '/medicalCondition',
      tags: ['MedicalCondition'],
      description: 'Retrival of a single medical condition',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(MedicalConditionFullResponseSchema),
  getMedicalConditionSearch: oc
    .route({
      method: 'GET',
      path: '/medicalCondition/search',
      tags: ['MedicalCondition'],
      description: 'Pagination over medical conditions',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(MedicalConditionBaseResponseSchema),
  postMedicalConditionSearch: oc
    .route({
      method: 'POST',
      path: '/medicalCondition/search',
      tags: ['MedicalCondition'],
      description: 'Searching medical conditions',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(MedicalConditionBaseResponseSchema),
  getMovie: oc
    .route({
      method: 'GET',
      path: '/movie',
      tags: ['Movie'],
      description: 'Retrival of a single movie',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(MovieFullResponseSchema),
  getMovieSearch: oc
    .route({
      method: 'GET',
      path: '/movie/search',
      tags: ['Movie'],
      description: 'Pagination over movies',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(MovieBaseResponseSchema),
  postMovieSearch: oc
    .route({
      method: 'POST',
      path: '/movie/search',
      tags: ['Movie'],
      description: 'Searching movies',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(MovieBaseResponseSchema),
  getOccupation: oc
    .route({
      method: 'GET',
      path: '/occupation',
      tags: ['Occupation'],
      description: 'Retrival of a single occupation',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(OccupationFullResponseSchema),
  getOccupationSearch: oc
    .route({
      method: 'GET',
      path: '/occupation/search',
      tags: ['Occupation'],
      description: 'Pagination over occupations',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(OccupationBaseResponseSchema),
  postOccupationSearch: oc
    .route({
      method: 'POST',
      path: '/occupation/search',
      tags: ['Occupation'],
      description: 'Searching occupations',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(OccupationBaseResponseSchema),
  getOrganization: oc
    .route({
      method: 'GET',
      path: '/organization',
      tags: ['Organization'],
      description: 'Retrival of a single organization',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(OrganizationFullResponseSchema),
  getOrganizationSearch: oc
    .route({
      method: 'GET',
      path: '/organization/search',
      tags: ['Organization'],
      description: 'Pagination over organizations',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(OrganizationBaseResponseSchema),
  postOrganizationSearch: oc
    .route({
      method: 'POST',
      path: '/organization/search',
      tags: ['Organization'],
      description: 'Searching organizations',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(OrganizationBaseResponseSchema),
  getPerformer: oc
    .route({
      method: 'GET',
      path: '/performer',
      tags: ['Performer'],
      description: 'Retrival of a single performer',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(PerformerFullResponseSchema),
  getPerformerSearch: oc
    .route({
      method: 'GET',
      path: '/performer/search',
      tags: ['Performer'],
      description: 'Pagination over performers',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(PerformerBaseResponseSchema),
  postPerformerSearch: oc
    .route({
      method: 'POST',
      path: '/performer/search',
      tags: ['Performer'],
      description: 'Searching performers',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(PerformerBaseResponseSchema),
  getSeason: oc
    .route({
      method: 'GET',
      path: '/season',
      tags: ['Season'],
      description: 'Retrival of a single season',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(SeasonFullResponseSchema),
  getSeasonSearch: oc
    .route({
      method: 'GET',
      path: '/season/search',
      tags: ['Season'],
      description: 'Pagination over seasons',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(SeasonBaseResponseSchema),
  postSeasonSearch: oc
    .route({
      method: 'POST',
      path: '/season/search',
      tags: ['Season'],
      description: 'Searching seasons',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(SeasonBaseResponseSchema),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['Series'],
      description: 'Retrival of a single series',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(SeriesFullResponseSchema),
  getSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/series/search',
      tags: ['Series'],
      description: 'Pagination over series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(SeriesBaseResponseSchema),
  postSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/series/search',
      tags: ['Series'],
      description: 'Searching series',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(SeriesBaseResponseSchema),
  getSoundtrack: oc
    .route({
      method: 'GET',
      path: '/soundtrack',
      tags: ['Soundtrack'],
      description: 'Retrival of a single soundtrack',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(SoundtrackFullResponseSchema),
  getSoundtrackSearch: oc
    .route({
      method: 'GET',
      path: '/soundtrack/search',
      tags: ['Soundtrack'],
      description: 'Pagination over soundtracks',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(SoundtrackBaseResponseSchema),
  postSoundtrackSearch: oc
    .route({
      method: 'POST',
      path: '/soundtrack/search',
      tags: ['Soundtrack'],
      description: 'Searching soundtracks',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(SoundtrackBaseResponseSchema),
  getSpacecraft: oc
    .route({
      method: 'GET',
      path: '/spacecraft',
      tags: ['Spacecraft'],
      description: 'Retrival of a single spacecraft',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(SpacecraftFullResponseSchema),
  getSpacecraftSearch: oc
    .route({
      method: 'GET',
      path: '/spacecraft/search',
      tags: ['Spacecraft'],
      description: 'Pagination over spacecrafts',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(SpacecraftBaseResponseSchema),
  postSpacecraftSearch: oc
    .route({
      method: 'POST',
      path: '/spacecraft/search',
      tags: ['Spacecraft'],
      description: 'Searching spacecrafts',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(SpacecraftBaseResponseSchema),
  getSpacecraftClass: oc
    .route({
      method: 'GET',
      path: '/spacecraftClass',
      tags: ['SpacecraftClass'],
      description: 'Retrival of a single spacecraft class',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(SpacecraftClassFullResponseSchema),
  getSpacecraftClassSearch: oc
    .route({
      method: 'GET',
      path: '/spacecraftClass/search',
      tags: ['SpacecraftClass'],
      description: 'Pagination over spacecraft classes',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(SpacecraftClassBaseResponseSchema),
  postSpacecraftClassSearch: oc
    .route({
      method: 'POST',
      path: '/spacecraftClass/search',
      tags: ['SpacecraftClass'],
      description: 'Searching spacecraft classes',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(SpacecraftClassBaseResponseSchema),
  getSpecies: oc
    .route({
      method: 'GET',
      path: '/species',
      tags: ['Species'],
      description: 'Retrival of a single species',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(SpeciesFullResponseSchema),
  getSpeciesSearch: oc
    .route({
      method: 'GET',
      path: '/species/search',
      tags: ['Species'],
      description: 'Pagination over species',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(SpeciesBaseResponseSchema),
  postSpeciesSearch: oc
    .route({
      method: 'POST',
      path: '/species/search',
      tags: ['Species'],
      description: 'Searching species',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(SpeciesBaseResponseSchema),
  getStaff: oc
    .route({
      method: 'GET',
      path: '/staff',
      tags: ['Staff'],
      description: 'Retrival of a single staff',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(StaffFullResponseSchema),
  getStaffSearch: oc
    .route({
      method: 'GET',
      path: '/staff/search',
      tags: ['Staff'],
      description: 'Pagination over staff',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(StaffBaseResponseSchema),
  postStaffSearch: oc
    .route({
      method: 'POST',
      path: '/staff/search',
      tags: ['Staff'],
      description: 'Searching staff',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(StaffBaseResponseSchema),
  getTechnology: oc
    .route({
      method: 'GET',
      path: '/technology',
      tags: ['Technology'],
      description: 'Retrival of a single technology',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(TechnologyFullResponseSchema),
  getTechnologySearch: oc
    .route({
      method: 'GET',
      path: '/technology/search',
      tags: ['Technology'],
      description: 'Pagination over technology',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(TechnologyBaseResponseSchema),
  postTechnologySearch: oc
    .route({
      method: 'POST',
      path: '/technology/search',
      tags: ['Technology'],
      description: 'Searching technology',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(TechnologyBaseResponseSchema),
  getTitle: oc
    .route({
      method: 'GET',
      path: '/title',
      tags: ['Title'],
      description: 'Retrival of a single title',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(TitleFullResponseSchema),
  getTitleSearch: oc
    .route({
      method: 'GET',
      path: '/title/search',
      tags: ['Title'],
      description: 'Pagination over titles',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(TitleBaseResponseSchema),
  postTitleSearch: oc
    .route({
      method: 'POST',
      path: '/title/search',
      tags: ['Title'],
      description: 'Searching titles',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(TitleBaseResponseSchema),
  getTradingCard: oc
    .route({
      method: 'GET',
      path: '/tradingCard',
      tags: ['TradingCard'],
      description: 'Retrival of a single trading card',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(TradingCardFullResponseSchema),
  getTradingCardSearch: oc
    .route({
      method: 'GET',
      path: '/tradingCard/search',
      tags: ['TradingCard'],
      description: 'Pagination over trading cards',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(TradingCardBaseResponseSchema),
  postTradingCardSearch: oc
    .route({
      method: 'POST',
      path: '/tradingCard/search',
      tags: ['TradingCard'],
      description: 'Searching trading cards',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(TradingCardBaseResponseSchema),
  getTradingCardDeck: oc
    .route({
      method: 'GET',
      path: '/tradingCardDeck',
      tags: ['TradingCardDeck'],
      description: 'Retrival of a single trading card deck',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(TradingCardDeckFullResponseSchema),
  getTradingCardDeckSearch: oc
    .route({
      method: 'GET',
      path: '/tradingCardDeck/search',
      tags: ['TradingCardDeck'],
      description: 'Pagination over trading card decks',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(TradingCardDeckBaseResponseSchema),
  postTradingCardDeckSearch: oc
    .route({
      method: 'POST',
      path: '/tradingCardDeck/search',
      tags: ['TradingCardDeck'],
      description: 'Searching trading card decks',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(TradingCardDeckBaseResponseSchema),
  getTradingCardSet: oc
    .route({
      method: 'GET',
      path: '/tradingCardSet',
      tags: ['TradingCardSet'],
      description: 'Retrival of a single trading card set',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(TradingCardSetFullResponseSchema),
  getTradingCardSetSearch: oc
    .route({
      method: 'GET',
      path: '/tradingCardSet/search',
      tags: ['TradingCardSet'],
      description: 'Pagination over trading card sets',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(TradingCardSetBaseResponseSchema),
  postTradingCardSetSearch: oc
    .route({
      method: 'POST',
      path: '/tradingCardSet/search',
      tags: ['TradingCardSet'],
      description: 'Searching trading card sets',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(TradingCardSetBaseResponseSchema),
  getVideoGame: oc
    .route({
      method: 'GET',
      path: '/videoGame',
      tags: ['VideoGame'],
      description: 'Retrival of a single video game',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(VideoGameFullResponseSchema),
  getVideoGameSearch: oc
    .route({
      method: 'GET',
      path: '/videoGame/search',
      tags: ['VideoGame'],
      description: 'Pagination over video games',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(VideoGameBaseResponseSchema),
  postVideoGameSearch: oc
    .route({
      method: 'POST',
      path: '/videoGame/search',
      tags: ['VideoGame'],
      description: 'Searching video games',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(VideoGameBaseResponseSchema),
  getVideoRelease: oc
    .route({
      method: 'GET',
      path: '/videoRelease',
      tags: ['VideoRelease'],
      description: 'Retrival of a single video release',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(VideoReleaseFullResponseSchema),
  getVideoReleaseSearch: oc
    .route({
      method: 'GET',
      path: '/videoRelease/search',
      tags: ['VideoRelease'],
      description: 'Pagination over video releases',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(VideoReleaseBaseResponseSchema),
  postVideoReleaseSearch: oc
    .route({
      method: 'POST',
      path: '/videoRelease/search',
      tags: ['VideoRelease'],
      description: 'Searching video releases',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(VideoReleaseBaseResponseSchema),
  getWeapon: oc
    .route({
      method: 'GET',
      path: '/weapon',
      tags: ['Weapon'],
      description: 'Retrival of a single weapon',
    })
    .input(type({ uid: type('string'), 'apiKey?': type('string') }))
    .output(WeaponFullResponseSchema),
  getWeaponSearch: oc
    .route({
      method: 'GET',
      path: '/weapon/search',
      tags: ['Weapon'],
      description: 'Pagination over weapons',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'apiKey?': type('string'),
      }),
    )
    .output(WeaponBaseResponseSchema),
  postWeaponSearch: oc
    .route({
      method: 'POST',
      path: '/weapon/search',
      tags: ['Weapon'],
      description: 'Searching weapons',
    })
    .input(
      type({
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string'),
        'apiKey?': type('string'),
      }),
    )
    .output(WeaponBaseResponseSchema),
}
