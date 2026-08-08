//nekotorie brauzernie rashireniya podderzhivayut tolko ASCII, poetomu v faile tolko latinskie simvoly
//Proxy Switcher and Manager podderzhivaet kirilicu tolko v kommentariyah

const proksirovatEtiDomeniIIhSubdomeni = [
"akanji.ru",
"planetcalc.ru",
"reactdev.ru",
"role-me.ru",				//hostvds.com: "This site can't be reached"
"trychatgpt.ru",
],

neProksirovatEtiDomeniNoProksirovatIhSubdomeni = [
"google.com",
"accounts.google.com",		//chtoby google ne prosil nomer telefona pri vhode v akkaunt
],

neProksirovatEtiIp = [
"127",
"192",
],

neProksirovatEtiDomeniIIhSubdomeni = [
"localhost",
"xn--p1ai",					//Domeni .rf, dlya proverki spiska cherez ip-adres uspolzuy .rf-domen: https://xn--90aihhxfgb.xn--p1ai/whois
"ru",						//vsya ru-zona dolzhna otkryvt'sya napryamuyu. dlya proverki ip-adresa servera ispolzuj whoer.net
"2gis.com",					//dlya raboti 2gis.ru
//"4pda.to",				//uvelichenie skorosti skachivaniya
"aliexpress.com",
//"aniboom.one",			//hostvds.com: ne rabotal pleer na animego.org
//"animego.org",			//hostvds.com: "This page isn't working"
"apple.com",				//na sluchaj, esli icloud okazhetsya zavyazan na apple.com
"backit.me",				//hostvds.com: posle logina otobrazhalas' oshibka "406 Not Acceptable"
"boosty.to",				//hostvds.com: "This site can't be reached"
"cdn-apple.com",			//uvelichenie skorosti skachivaniya s icloud.com
"chizhik.club",				//hostvds.com: "Forbidden"
"disk.yandex.com",
"drive.google.com",
"fix-price.com",			//hostvds.com: ne rabotaet vypadayushchij spisok gorodov
//"gidonline-film.fun",		//hostvds.com: "Sorry, you have been blocked"
//"googleusercontent.com",	//bolshie avatarki v profilyah kanalov na youtube, ssylki na skachivanie s drive.google.com
//"googlevideo.com",		//ne proksirovat' video s youtube + inogda na nuxt.cloud youtube otobrazhal oshibku "Oshibka. Povtorite popytku pozzhe. Identifikator vosproizvedeniya: Sd-xChllSJt4BLwm. Podrobnee"
"hcaptcha.com",				//avito opredelyaet stranu cherez hcaptcha "Dostup ogranichen: problema s IP"
"hostvds.com",				//vhod v panel upravleniya serverom, esli server ne dostupen
"icloud.com",				//uvelichenie skorosti skachivaniya
"kari.com",					//hostvds.com: krivo rabotaet sait
"kupikod.com",				//hostvds.com: oshibka cloudflare "Sorry, you have been blocked"
//"lordfilm",				//hostvds.com: oshibka cloudflare "Sorry, you have been blocked" ili ngnix "404 not found"
//"mangalib.me",			//hostvds.com: "Pohozhe chto vash zapros byl zablokirovan"
"mega.io",
"mega.nz",
//"megabonus.com",			//dlya opredeleniya strani
"mycdn.me",					//cdn vk.com
//"netflix.com",
"nvidia.com",
"otzovik.com",				//"Podtverdite, chto vy ne robot"
//"ozonusercontent.com",	//hostvds.com: pri otkritii ozon.ru Proxy SwitchyOmega otobrazhal oshibku seti dlya ozonusercontent.com
"pally.info",				//oplata plati.io
"plati.io",					//hostvds.com: "This site can't be reached"
"plati.market",
"plati.ru",
//"pornhub.com",			//cherez proxy dolgo progruzhayutsya skripty na pornhub.com, a poka oni ne progruzyatsya, ne rabotayut knopki dobavit v izbrannoe i podpisatsya
"sta.sh",
"steampowered.com",
"steamstatic.com",			//steam
"storage.yandex.net",		//ssylki na skachivanie s Yandex.Disk
//"t.me",
//"telegram.org",
"twitch.tv",
"userapi.com",				//cdn vk.com
"virustotal.com",
"vk.com",
"vk-portal.net",			///pri otkritii vk.com Proxy SwitchyOmega otobrazhal oshibku seti dlya vk-portal.net
"yandex.com",				//hostvds.com: trebuet vvesti kapchu dlya Yandex.Kartinok
//"youtu.be",
//"youtube.com",
"zoom.us",
],

//bez tochki pered host i e metod dnsDomainIs vozvrashaet true dlya dnsDomainIs("hentaicloud.com","icloud.com")
isHostInArray = (array, host) => array.some( e => dnsDomainIs("." + host, "." + e) || dnsDomainIs(host, "www." + e) );


function FindProxyForURL(url, host) {
	//proksirovatEtiDomeniIIhSubdomeni proveryat' v pervuyu ochered' t.k. tam mogut byt' domeni v zone ru, kotorie nado proksirovat'
	if ( isHostInArray(proksirovatEtiDomeniIIhSubdomeni, host) ) {
		return "SOCKS5 localhost:1080; DIRECT";
	}

	//Vse domeni massiva neProksirovatEtiDomeniNoProksirovatIhSubdomeni vernut DIRECT
	//Vse subdomeni massiva neProksirovatEtiDomeniNoProksirovatIhSubdomeni poluchat SOCKS5 na sleduyushem shage
	if (
		neProksirovatEtiDomeniNoProksirovatIhSubdomeni.some( e => e == host || "www." + e == host )
		||
		neProksirovatEtiIp.some( e => e == host.split('.')[0] )
	) {
		return "DIRECT";
	}

	if ( !isHostInArray(neProksirovatEtiDomeniIIhSubdomeni, host) ) {
		return "SOCKS5 localhost:1080; DIRECT";
	}

	return "DIRECT";
}
