/* Country ; Region | Capital | other accepted spellings (;) | note */
var REGIONS = {
'United States': `Alabama|Montgomery
Alaska|Juneau
Arizona|Phoenix
Arkansas|Little Rock
California|Sacramento
Colorado|Denver
Connecticut|Hartford
Delaware|Dover
Florida|Tallahassee
Georgia|Atlanta
Hawaii|Honolulu
Idaho|Boise
Illinois|Springfield
Indiana|Indianapolis
Iowa|Des Moines
Kansas|Topeka
Kentucky|Frankfort
Louisiana|Baton Rouge
Maine|Augusta
Maryland|Annapolis
Massachusetts|Boston
Michigan|Lansing
Minnesota|Saint Paul|St. Paul
Mississippi|Jackson
Missouri|Jefferson City
Montana|Helena
Nebraska|Lincoln
Nevada|Carson City
New Hampshire|Concord
New Jersey|Trenton
New Mexico|Santa Fe
New York|Albany
North Carolina|Raleigh
North Dakota|Bismarck
Ohio|Columbus
Oklahoma|Oklahoma City
Oregon|Salem
Pennsylvania|Harrisburg
Rhode Island|Providence
South Carolina|Columbia
South Dakota|Pierre
Tennessee|Nashville
Texas|Austin
Utah|Salt Lake City
Vermont|Montpelier
Virginia|Richmond
Washington|Olympia
West Virginia|Charleston
Wisconsin|Madison
Wyoming|Cheyenne`,
'Canada': `Alberta|Edmonton
British Columbia|Victoria
Manitoba|Winnipeg
New Brunswick|Fredericton
Newfoundland and Labrador|Saint John's|St. John's
Nova Scotia|Halifax
Ontario|Toronto
Prince Edward Island|Charlottetown
Quebec|Quebec City|Québec
Saskatchewan|Regina
Northwest Territories|Yellowknife
Nunavut|Iqaluit
Yukon|Whitehorse`,
'Germany': `Baden-Württemberg|Stuttgart
Bavaria|Munich|München
Berlin|Berlin||A city-state.
Brandenburg|Potsdam
Bremen|Bremen||A city-state (Bremen and Bremerhaven).
Hamburg|Hamburg||A city-state.
Hesse|Wiesbaden
Lower Saxony|Hanover|Hannover
Mecklenburg-Vorpommern|Schwerin
North Rhine-Westphalia|Düsseldorf
Rhineland-Palatinate|Mainz
Saarland|Saarbrücken
Saxony|Dresden
Saxony-Anhalt|Magdeburg
Schleswig-Holstein|Kiel
Thuringia|Erfurt`,
'Australia': `New South Wales|Sydney
Victoria|Melbourne
Queensland|Brisbane
Western Australia|Perth
South Australia|Adelaide
Tasmania|Hobart
Australian Capital Territory|Canberra
Northern Territory|Darwin`,
'India': `Andhra Pradesh|Amaravati
Arunachal Pradesh|Itanagar
Assam|Dispur
Bihar|Patna
Chhattisgarh|Raipur
Goa|Panaji
Gujarat|Gandhinagar
Haryana|Chandigarh||Chandigarh is shared with Punjab.
Himachal Pradesh|Shimla
Jharkhand|Ranchi
Karnataka|Bengaluru|Bangalore
Kerala|Thiruvananthapuram|Trivandrum
Madhya Pradesh|Bhopal
Maharashtra|Mumbai|Bombay
Manipur|Imphal
Meghalaya|Shillong
Mizoram|Aizawl
Nagaland|Kohima
Odisha|Bhubaneswar
Punjab|Chandigarh||Chandigarh is shared with Haryana.
Rajasthan|Jaipur
Sikkim|Gangtok
Tamil Nadu|Chennai|Madras
Telangana|Hyderabad
Tripura|Agartala
Uttar Pradesh|Lucknow
Uttarakhand|Dehradun
West Bengal|Kolkata|Calcutta`
};
var STATES = [];
Object.keys(REGIONS).forEach(function (country) {
  REGIONS[country].split('\n').forEach(function (l) {
    var p = l.split('|');
    STATES.push({ a: p[0], b: p[1], group: country, alt: p[2] ? p[2].split(';') : [], note: p[3] || '' });
  });
});
