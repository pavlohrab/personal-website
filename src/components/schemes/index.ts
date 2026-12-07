import Geodia from './Geodia.astro';
import Acido from './Acido.astro';
import Host from './Host.astro';
import Dedenne from './Dedenne.astro';
import Airpcr from './Airpcr.astro';
import Vuurtoren from './Vuurtoren.astro';
import Dictyota from './Dictyota.astro';

export const schemeIds = ['geodia', 'acido', 'host', 'dedenne', 'airpcr', 'vuurtoren', 'dictyota'] as const;
export type SchemeId = (typeof schemeIds)[number];

export const schemes: Record<SchemeId, typeof Geodia> = {
	geodia: Geodia,
	acido: Acido,
	host: Host,
	dedenne: Dedenne,
	airpcr: Airpcr,
	vuurtoren: Vuurtoren,
	dictyota: Dictyota,
};
