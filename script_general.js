(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"children":["this.MainViewer"],"defaultMenu":["fullscreen","mute","rotation"],"width":"100%","id":"rootPlayer","data":{"locales":{"es":"locale/es.txt"},"displayTooltipInTouchScreens":true,"history":{},"textToSpeechConfig":{"pitch":1,"speechOnQuizQuestion":false,"speechOnInfoWindow":false,"rate":1,"speechOnTooltip":false,"stopBackgroundAudio":false,"volume":1},"name":"Player4153","defaultLocale":"es"},"backgroundColor":["#FFFFFF"],"hash": "c3debb258a2979411f320a73b4b175d30b585326113e14ec3bf28aaf1337d8c7", "definitions": [{"initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera","enterPointingToHorizon":true,"id":"panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_camera","initialSequence":"this.sequence_1E012DD8_1639_7A8B_41A9_E1C3D312798C"},{"id":"mainPlayList","items":[{"class":"PanoramaPlayListItem","media":"this.panorama_1E01EA19_1639_398C_41A7_31C564E3BF67","player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)"},{"class":"PanoramaPlayListItem","media":"this.panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05","player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 2)"},{"class":"PanoramaPlayListItem","media":"this.panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7","player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 2, 3)"},{"class":"PanoramaPlayListItem","media":"this.panorama_1E01C39E_163A_EE84_41A1_92DE8288896F","player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 3, 4)"},{"class":"PanoramaPlayListItem","media":"this.panorama_1E01A68E_1639_1684_41A6_D50163D43115","end":"this.trigger('tourEnded')","player":"this.MainViewerPanoramaPlayer","camera":"this.panorama_1E01A68E_1639_1684_41A6_D50163D43115_camera","begin":"this.setEndToItemIndex(this.mainPlayList, 4, 0)"}],"class":"PlayList"},{"vfov":180,"hfov":360,"thumbnailUrl":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_t.webp","id":"panorama_1E01A68E_1639_1684_41A6_D50163D43115","class":"Panorama","frames":[{"thumbnailUrl":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_t.webp","class":"CubicPanoramaFrame","cube":{"levels":[{"rowCount":9,"height":4608,"url":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_0/{face}/0/{row}_{column}.webp","colCount":54,"class":"TiledImageResourceLevel","tags":"ondemand","width":27648},{"rowCount":5,"height":2560,"url":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_0/{face}/1/{row}_{column}.webp","colCount":30,"class":"TiledImageResourceLevel","tags":"ondemand","width":15360},{"rowCount":3,"height":1536,"url":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_0/{face}/2/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","tags":"ondemand","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_0/{face}/3/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","tags":"ondemand","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_1E01A68E_1639_1684_41A6_D50163D43115_0/{face}/4/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","tags":["ondemand","preload"],"width":3072}],"class":"ImageResource"}}],"data":{"label":"DJI_20251207114029_0028_V"},"label":trans('panorama_1E01A68E_1639_1684_41A6_D50163D43115.label'),"hfovMax":130},{"id":"MainViewerPanoramaPlayer","displayPlaybackBar":true,"class":"PanoramaPlayer","arrowKeysAction":"translate","touchControlMode":"drag_rotation","aaEnabled":true,"keepModel3DLoadedWithoutLocation":true,"mouseControlMode":"drag_rotation","viewerArea":"this.MainViewer"},{"vfov":180,"hfov":360,"data":{"label":"DJI_20251207114218_0029_V"},"thumbnailUrl":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_t.webp","id":"panorama_1E01EA19_1639_398C_41A7_31C564E3BF67","class":"Panorama","frames":[{"thumbnailUrl":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_t.webp","class":"CubicPanoramaFrame","cube":{"levels":[{"rowCount":9,"height":4608,"url":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_0/{face}/0/{row}_{column}.webp","colCount":54,"class":"TiledImageResourceLevel","tags":"ondemand","width":27648},{"rowCount":5,"height":2560,"url":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_0/{face}/1/{row}_{column}.webp","colCount":30,"class":"TiledImageResourceLevel","tags":"ondemand","width":15360},{"rowCount":3,"height":1536,"url":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_0/{face}/2/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","tags":"ondemand","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_0/{face}/3/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","tags":"ondemand","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_1E01EA19_1639_398C_41A7_31C564E3BF67_0/{face}/4/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","tags":["ondemand","preload"],"width":3072}],"class":"ImageResource"}}],"overlays":["this.overlay_1CF3FB41_17D9_7FFD_41B2_99FD565AD05D"],"adjacentPanoramas":[{"data":{"overlayID":"overlay_1CF3FB41_17D9_7FFD_41B2_99FD565AD05D"},"class":"AdjacentPanorama","panorama":"this.panorama_1E01C39E_163A_EE84_41A1_92DE8288896F","distance":100,"backwardYaw":1.89,"yaw":-158.83,"select":"this.overlay_1CF3FB41_17D9_7FFD_41B2_99FD565AD05D.get('areas').forEach(function(a){ a.trigger('click') })"}],"label":trans('panorama_1E01EA19_1639_398C_41A7_31C564E3BF67.label'),"hfovMax":130},{"initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera","enterPointingToHorizon":true,"id":"panorama_1E01A68E_1639_1684_41A6_D50163D43115_camera","initialSequence":"this.sequence_1E010DD8_1639_7A8B_4163_0572D3C679E2"},{"initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera","enterPointingToHorizon":true,"id":"panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_camera","initialSequence":"this.sequence_1E016DD7_1639_7A85_41A1_8F0520426DB5"},{"initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera","enterPointingToHorizon":true,"id":"panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_camera","initialSequence":"this.sequence_1E014DD7_1639_7A85_419E_EDC6BB514E79"},{"vfov":180,"hfov":360,"data":{"label":"DJI_20251207113830_0027_V"},"thumbnailUrl":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_t.webp","id":"panorama_1E01C39E_163A_EE84_41A1_92DE8288896F","class":"Panorama","frames":[{"thumbnailUrl":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_t.webp","class":"CubicPanoramaFrame","cube":{"levels":[{"rowCount":9,"height":4608,"url":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_0/{face}/0/{row}_{column}.webp","colCount":54,"class":"TiledImageResourceLevel","tags":"ondemand","width":27648},{"rowCount":5,"height":2560,"url":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_0/{face}/1/{row}_{column}.webp","colCount":30,"class":"TiledImageResourceLevel","tags":"ondemand","width":15360},{"rowCount":3,"height":1536,"url":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_0/{face}/2/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","tags":"ondemand","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_0/{face}/3/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","tags":"ondemand","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_1E01C39E_163A_EE84_41A1_92DE8288896F_0/{face}/4/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","tags":["ondemand","preload"],"width":3072}],"class":"ImageResource"}}],"overlays":["this.overlay_1DF0AEBD_17C9_1684_419C_84ECBE71F622"],"adjacentPanoramas":[{"data":{"overlayID":"overlay_1DF0AEBD_17C9_1684_419C_84ECBE71F622"},"class":"AdjacentPanorama","panorama":"this.panorama_1E01EA19_1639_398C_41A7_31C564E3BF67","distance":100,"backwardYaw":-158.83,"yaw":1.89,"select":"this.overlay_1DF0AEBD_17C9_1684_419C_84ECBE71F622.get('areas').forEach(function(a){ a.trigger('click') })"}],"label":trans('panorama_1E01C39E_163A_EE84_41A1_92DE8288896F.label'),"hfovMax":130},{"initialPosition":{"pitch":0,"class":"PanoramaCameraPosition","yaw":0},"class":"PanoramaCamera","enterPointingToHorizon":true,"id":"panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_camera","initialSequence":"this.sequence_1E01CDD8_1639_7A8B_41AE_379111EA6776"},{"vfov":180,"hfov":360,"thumbnailUrl":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_t.webp","id":"panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7","class":"Panorama","frames":[{"thumbnailUrl":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_t.webp","class":"CubicPanoramaFrame","cube":{"levels":[{"rowCount":9,"height":4608,"url":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_0/{face}/0/{row}_{column}.webp","colCount":54,"class":"TiledImageResourceLevel","tags":"ondemand","width":27648},{"rowCount":5,"height":2560,"url":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_0/{face}/1/{row}_{column}.webp","colCount":30,"class":"TiledImageResourceLevel","tags":"ondemand","width":15360},{"rowCount":3,"height":1536,"url":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_0/{face}/2/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","tags":"ondemand","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_0/{face}/3/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","tags":"ondemand","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7_0/{face}/4/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","tags":["ondemand","preload"],"width":3072}],"class":"ImageResource"}}],"data":{"label":"DJI_20251207104739_0013_V"},"label":trans('panorama_1FAA8E70_163B_399B_41B2_E68EF638CBA7.label'),"hfovMax":130},{"playbackBarHeadBorderColor":"#000000","playbackBarBorderSize":0,"toolTipBackgroundColor":"#F6F6F6","subtitlesTop":0,"firstTransitionDuration":0,"subtitlesFontColor":"#FFFFFF","progressBackgroundColorRatios":[0],"width":"100%","surfaceReticleSelectionColor":"#FFFFFF","toolTipPaddingTop":4,"progressRight":"33%","subtitlesTextShadowColor":"#000000","data":{"name":"Main Viewer"},"subtitlesFontSize":"3vmin","progressBarBackgroundColorDirection":"horizontal","progressOpacity":0.7,"playbackBarHeadShadowBlurRadius":3,"subtitlesBackgroundOpacity":0.2,"progressBarBackgroundColorRatios":[0],"vrThumbstickRotationStep":20,"progressBarBorderColor":"#000000","subtitlesBorderColor":"#FFFFFF","playbackBarBackgroundOpacity":1,"playbackBarHeadBackgroundColorRatios":[0,1],"playbackBarLeft":0,"toolTipFontFamily":"Arial","toolTipFontColor":"#606060","playbackBarHeadHeight":15,"progressBorderColor":"#000000","playbackBarHeadShadowColor":"#000000","playbackBarHeadBorderSize":0,"playbackBarHeadShadow":true,"toolTipPaddingBottom":4,"toolTipFontSize":"1.11vmin","progressBarBackgroundColor":["#3399FF"],"vrPointerSelectionColor":"#FF6600","subtitlesBottom":50,"subtitlesTextShadowHorizontalLength":1,"progressBackgroundColor":["#000000"],"playbackBarHeadBackgroundColor":["#111111","#666666"],"progressBottom":10,"progressHeight":2,"playbackBarBottom":5,"vrPointerSelectionTime":2000,"progressBorderSize":0,"progressBarBorderSize":0,"id":"MainViewer","subtitlesFontFamily":"Arial","playbackBarHeight":10,"playbackBarHeadWidth":6,"class":"ViewerArea","vrPointerColor":"#FFFFFF","playbackBarBackgroundColorDirection":"vertical","progressBarBorderRadius":2,"playbackBarRight":0,"progressBorderRadius":2,"playbackBarProgressBorderSize":0,"playbackBarBackgroundColor":["#FFFFFF"],"playbackBarProgressBackgroundColor":["#3399FF"],"playbackBarProgressBorderRadius":0,"toolTipPaddingRight":6,"progressLeft":"33%","toolTipPaddingLeft":6,"toolTipBorderColor":"#767676","toolTipTextShadowColor":"#000000","playbackBarHeadShadowOpacity":0.7,"minHeight":50,"toolTipShadowColor":"#333138","playbackBarProgressBackgroundColorRatios":[0],"minWidth":100,"subtitlesTextShadowVerticalLength":1,"surfaceReticleColor":"#FFFFFF","propagateClick":false,"playbackBarBorderRadius":0,"playbackBarBorderColor":"#FFFFFF","playbackBarProgressBorderColor":"#000000","subtitlesGap":0,"height":"100%","playbackBarHeadBorderRadius":0,"subtitlesBackgroundColor":"#000000","subtitlesTextShadowOpacity":1},{"vfov":180,"hfov":360,"thumbnailUrl":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_t.webp","id":"panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05","class":"Panorama","frames":[{"thumbnailUrl":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_t.webp","class":"CubicPanoramaFrame","cube":{"levels":[{"rowCount":9,"height":4608,"url":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_0/{face}/0/{row}_{column}.webp","colCount":54,"class":"TiledImageResourceLevel","tags":"ondemand","width":27648},{"rowCount":5,"height":2560,"url":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_0/{face}/1/{row}_{column}.webp","colCount":30,"class":"TiledImageResourceLevel","tags":"ondemand","width":15360},{"rowCount":3,"height":1536,"url":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_0/{face}/2/{row}_{column}.webp","colCount":18,"class":"TiledImageResourceLevel","tags":"ondemand","width":9216},{"rowCount":2,"height":1024,"url":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_0/{face}/3/{row}_{column}.webp","colCount":12,"class":"TiledImageResourceLevel","tags":"ondemand","width":6144},{"rowCount":1,"height":512,"url":"media/panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05_0/{face}/4/{row}_{column}.webp","colCount":6,"class":"TiledImageResourceLevel","tags":["ondemand","preload"],"width":3072}],"class":"ImageResource"}}],"data":{"label":"DJI_20251207114419_0030_V"},"label":trans('panorama_1E01BBBB_1639_1E8C_41A7_1FEAD0FA2D05.label'),"hfovMax":130},{"class":"PanoramaCameraSequence","movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_1E012DD8_1639_7A8B_41A9_E1C3D312798C"},{"class":"HotspotPanoramaOverlay","maps":[],"items":[{"pitch":13.48,"class":"HotspotPanoramaOverlayImage","vfov":10.08,"yaw":-158.83,"distance":50,"scaleMode":"fit_inside","rotationX":-7.56,"data":{"label":"IrADji_20251207113830_0027_v"},"image":"this.res_02A21AC3_17DF_1EFC_41AD_1D67409C76C0","hfov":16.55}],"enabledInCardboard":true,"useHandCursor":true,"id":"overlay_1CF3FB41_17D9_7FFD_41B2_99FD565AD05D","rollOverDisplay":true,"data":{"label":"IrADji_20251207113830_0027_v"},"areas":["this.HotspotPanoramaOverlayArea_1CF3AB42_17D9_7FFF_41B3_076FC217A816"]},{"class":"PanoramaCameraSequence","movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_1E010DD8_1639_7A8B_4163_0572D3C679E2"},{"class":"PanoramaCameraSequence","movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_1E016DD7_1639_7A85_41A1_8F0520426DB5"},{"class":"PanoramaCameraSequence","movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_1E014DD7_1639_7A85_419E_EDC6BB514E79"},{"class":"HotspotPanoramaOverlay","maps":[],"items":[{"pitch":0.04,"class":"HotspotPanoramaOverlayImage","vfov":3.23,"yaw":1.89,"distance":50,"scaleMode":"fit_inside","image":"this.res_02A2AAC8_17DF_1E8B_419E_9AF85E671806","data":{"label":"IrADji_20251207114218_0029_v"},"hfov":3.68}],"enabledInCardboard":true,"useHandCursor":true,"id":"overlay_1DF0AEBD_17C9_1684_419C_84ECBE71F622","data":{"label":"IrADji_20251207114218_0029_v"},"areas":["this.HotspotPanoramaOverlayArea_021BDEA8_17DB_768D_418E_9DD5F03188AE"]},{"class":"PanoramaCameraSequence","movements":[{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_in","yawDelta":18.5},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","yawDelta":323},{"yawSpeed":7.96,"class":"DistancePanoramaCameraMovement","easing":"cubic_out","yawDelta":18.5}],"id":"sequence_1E01CDD8_1639_7A8B_41AE_379111EA6776"},{"id":"res_02A21AC3_17DF_1EFC_41AD_1D67409C76C0","levels":[{"height":570,"url":"media/res_02A21AC3_17DF_1EFC_41AD_1D67409C76C0_0.webp","class":"ImageResourceLevel","width":763}],"class":"ImageResource"},{"displayTooltipInTouchScreens":true,"class":"HotspotPanoramaOverlayArea","mapColor":"any","id":"HotspotPanoramaOverlayArea_1CF3AB42_17D9_7FFF_41B3_076FC217A816","click":"this.setPlayListSelectedIndex(this.mainPlayList, 3)"},{"id":"res_02A2AAC8_17DF_1E8B_419E_9AF85E671806","levels":[{"height":115,"url":"media/res_02A2AAC8_17DF_1E8B_419E_9AF85E671806_0.webp","class":"ImageResourceLevel","width":131}],"class":"ImageResource"},{"displayTooltipInTouchScreens":true,"class":"HotspotPanoramaOverlayArea","mapColor":"any","id":"HotspotPanoramaOverlayArea_021BDEA8_17DB_768D_418E_9DD5F03188AE","click":"this.setPlayListSelectedIndex(this.mainPlayList, 0)"}],"layout":"absolute","start":"this.init()","class":"Player","minHeight":0,"scrollBarColor":"#000000","minWidth":0,"gap":10,"propagateClick":false,"backgroundColorRatios":[0],"height":"100%","scrollBarMargin":2,"scripts":{"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"textToSpeech":TDV.Tour.Script.textToSpeech,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"toggleVR":TDV.Tour.Script.toggleVR,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"clone":TDV.Tour.Script.clone,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"disableVR":TDV.Tour.Script.disableVR,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"cloneBindings":TDV.Tour.Script.cloneBindings,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"startMeasurement":TDV.Tour.Script.startMeasurement,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"getMainViewer":TDV.Tour.Script.getMainViewer,"playAudioList":TDV.Tour.Script.playAudioList,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"getKey":TDV.Tour.Script.getKey,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"setValue":TDV.Tour.Script.setValue,"existsKey":TDV.Tour.Script.existsKey,"getPixels":TDV.Tour.Script.getPixels,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"resumePlayers":TDV.Tour.Script.resumePlayers,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"openLink":TDV.Tour.Script.openLink,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"enableVR":TDV.Tour.Script.enableVR,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"setMapLocation":TDV.Tour.Script.setMapLocation,"getOverlays":TDV.Tour.Script.getOverlays,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"unregisterKey":TDV.Tour.Script.unregisterKey,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"init":TDV.Tour.Script.init,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"getComponentByName":TDV.Tour.Script.getComponentByName,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"initQuiz":TDV.Tour.Script.initQuiz,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"getMediaByName":TDV.Tour.Script.getMediaByName,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"executeJS":TDV.Tour.Script.executeJS,"registerKey":TDV.Tour.Script.registerKey,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"isPanorama":TDV.Tour.Script.isPanorama,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"initAnalytics":TDV.Tour.Script.initAnalytics,"quizShowScore":TDV.Tour.Script.quizShowScore,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"createTween":TDV.Tour.Script.createTween,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"shareSocial":TDV.Tour.Script.shareSocial,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"quizStart":TDV.Tour.Script.quizStart,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"mixObject":TDV.Tour.Script.mixObject,"downloadFile":TDV.Tour.Script.downloadFile,"showWindow":TDV.Tour.Script.showWindow,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"historyGoForward":TDV.Tour.Script.historyGoForward,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"quizFinish":TDV.Tour.Script.quizFinish,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"translate":TDV.Tour.Script.translate,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"historyGoBack":TDV.Tour.Script.historyGoBack,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"showPopupImage":TDV.Tour.Script.showPopupImage,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"setLocale":TDV.Tour.Script.setLocale}};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.2.7, Fri Dec 12 2025