(function() {
	'use strict';

	const PLUGIN_ID = 'cube_merge';
	const CUBE_DATA = 'cube_merge_data';
	const CODEC_HOOK = '__cube_merge_hook';
	const EPSILON = 1e-6;
	const EMBEDDED_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAtTUlEQVR42p2debxlV1Xnv2vvc+57r15V5spQmTGkiUiCDGFISEhoEFARgWATUEFBG/SDdNMOTfv5II79sVXotkUUATtBBBFtI4jy0UBCIAMEQiBjkVQqSU2pVFLDG+85Z6/+Y++zh3PuS7QfnxRvuPeec/Ze42/91trCk35dYeHTXfzx1IvPN9jLEV6E686rjDlbDBMFFUAVBFAR/wOACIggCqDhRYL/SRH/TkD8m/v3KCgO0fB5hD+HiygSX65o/0386m9BxH9+/n24W39VAVX/WRov0v+siIZPl3SfAuJUpp1rdyByF2q+bOmubXbdcPuGazfjS574b1cY+HTHmZfO21Z+UI28TVz3YsTO0a+2Kg6NN9p/aLxN/EL1V/IL6NLvi5voH7l/d9qkYgPFQFwUfw8ixv8cPjvdxfgnidfW7PoGRFBV+q1V6f/qgjAJ4p8URBEMIiY9gevWFfmSiPtwV5nPsfO6tbAJrhSNJ98A468KbHvhq4xUvy1SP11R0BZRddqvhORi60qpLyRbM6ly/m9RSzS7rAYpTV/p0TMNIlscCBvQf162Cb2gxNdL9vdMVfrtDtrZK6lG4cpUCkFEeg1UVJ36hzWIDa/r7hDlPd3u668ZremTbEB44bNr2bbwQWOqt3rBckGVXNhyLzGSVihbMI0P6v8e5EbwEiaS3qA6ks9+A7Tft9zI9BIqJpiVdHERg6obyHq5jfm1gpWL2qbq0rXVxfdrJmJe2yQKSy4IXi5xfuONRQR13Z/pKavv4NZbm1mbYMq1f69/wckXbzWnbbnOmMlb1XUd6hxgQW162rAo6rxEF7vq5TW+MNrgzE6rSw5DNLOvyZCLhs/Xzi+Ops9U1STY/gOzxRdEevPgV1rEJi0l2/twL/29eauaCYWAwSCYzIgI6hc8XlOjkxALWNQ5XNuJqd9q9m66jpMv3uov/l6zkQb4LT3pBVutnXwBay+gaxrE1F5qNTMpZGqfnKpmi6+FzElaoEJ6XHCCJjrc3qyn1+Qqny24zpLygaWXXMPIPm+WOQrX0IEQxI1j8FT5fYSnlOzT0/M0mLrGdd9yXfMy9t24P7+wSXfzXrj0UmttfQ3GXqBd0yBS+5vw9lwkSZbXVBdcgKBF3KAzrJt454nJrfkgcpHoDHPbTP8Oyc1W5k5FUnSTaWdyyKMLxZ9FDL3d9oLWm1YTNM1RGiofAPi7MjMEIP9WQEyNaxuMucDY6houvdTCe+MrbAqXPuhsc+afYic/rK5tRKQeLqJIGePE/xRM8Ad97CLZ/0rTlEK84Suk32TS/0cB6L/XJK1eEILYRcctYVH7BTfZZwyVXwZxq0kaK330LDOESbONN6R4RLMnyp9BLeoaTH0GB9pTOXL13/k1v1Olj1XtaZe+HKk+j2takGromVVTdKIjIyrJZGavkcH7ej/Qmy4ZqLZiohbFEFQ1qvYwaNVRmCnpczU5z34bknkZOuaBwxcD0SHL4FpZfpNppcTP15RXSO8b4utbTFU52lfw8A3/CFdYf4UzL50zTXe7mOqp3uGKKRffMQgbMjPYX9Rmf8pvNy3k2ERI9pk6+nxBikXrNTBuqgZzly1Y2gRJiyIpgi/D3j7+1+Jei2sMtzoLs/P4LWpitlaqSciiUxBjcN12N6nOZ+d16wZQO9VXiJ17qmrXKWI0WnIXw7H8ZghxsfTq3t+GOh9RkEcLuYkPaqkmLX6fI4REqpfa3Pwk099HUiEC6XMGzU1KmdKNfQyZ0/S+zNtyU3zGUGtLwRtcSxVcLmAS5Mkk/+TTBIO6Djt5qp22rwDU4P/9ObRPxjO3N7StWWgWQ0tcesb+YjKw7f1CIoOkTEJoaUofIbnW5GhGvjh53pD9rXDzxNer6igiSlqp4Xl15LD7tCX6JsKiZnlxFKx+Uwf+LvmsqGeqmJ/zP518yXnWym3ApLSKLtixpNLljZeSScwMIxhE7g2iukbzQ+GgtX9fcMZDGz2y3aoR4hDGmTO5zxotrIwjo7Bw+f0U91ckhcUWxR+K64X7ciFSTKG49uswdZ0805iaVyB2osHQl5GeJvufOeN8IxJ2opje9uo4apBRSCpPmJP3Vjl9lMaFUc2AsZgMDeKb4eJLqRHR+vUJmxAwraH5TAusWSaQyfY44I5Aog7WLn7rEDMxhlcYHJf0Nkd7s1NkttmHZShmDL/IM8hBBDQTgfKg3VCaREMYOkz2lCLjFCQLh0PEsgGklWtVGc5qlgUnGy8jL5G9XUp40EWUSDME1WtK4ZxVCtdAwmVB3CUG584NrzCFhGVOqkiMehVS561tlikig5vq7aTkqiozF0wHCc1Mqco3PCRRUgQIs5Ku5JNSFJmH1JrlF7O/VF0pSVoK52xJy8LbIkcRQEy43rlmUldP0a7LLXowaJpslqYs16urGSQkNvw+gyMKgyoDc/Jvw8V7/zKMqpLGzsp1M3Qz0yAv6Sb5sRAA9DZfVWesZeYBVaNHSxrWP68mAY13nPuKCKuI4jDwFGOMqXWInIuJi9YnTTk6mEyQ5FBY2igtATfJzQxPgg4MnOaorlDkzwmmHKcng2RJSJsgyRRrYXsCmJmBcwwcaNosF16btCoKxCDh08HdaYRBZGI0LwIVVq80JhqkuwCrZKCZMQnRZDZk8DmMby43WVo4sRk6oskVlpmJli5USjgg4jZicDhK2yHxE3vBys1aH2z05lijL+lxIy3MqIqMYgyXf5fQVq3im2WGRObYfe8EpcxsNYJS+TJJIblFzqi9r8gQyEJJk1OLsbZqhs2Jh6cL8K4vjXQznHIqRfZVswJy6PNhzStgGv2EZnCL9gGKkBmhDG9SpRRmHWily2Q8wHmagIzCrzD4fUIcB84yAl8pIVMdIpEms5+SVZlSWFc46hFi2UPFZLY7wckawuBeeqOO5NhMD3X3PqUIDHrz4VJRRiSPabPCXx/FeWEyMXkkCkIevmrmQ0oo0v/VFJKreTaYJyxdLIIXhZXcHsdsMKaOI7uXNisslBWwgpggvTNioNKUyzhqKhKktPhe7F2M6CDUjHFYUWoDVjRz644S8tMEUfUXiVm7yQo+UjjmAs/KYS8FFR3lOdUsyyPZrmmI91NylcVLPeCk2eIqI8PTr6L2psKIf94jy14LrEUWF/yiujIdCkXXWJTPCzO9+cvi62J7tMCGFBGvDc060ABGsPOCNUrnBihSH6qPQsgZlY7IqpAA7uR17KSFogYVLQgBRpEoQWU0ZKKdKyVSy3R/nJSPkzETJMNar/qHj1B1LXOveRWT3/t16uc+C3NkBZZXwRr/3zCk1OSnCqRJRoFnQoIiUt5hjaNtoFmC80/r+MOfcLzuQkfXQrPiF7eyBinQZsUVKdcGUVssHkRVz9g1EmsYaoKZIwUrsnDWZe3atLN5dT3P/gvYa8hW0BJRyJPYAsezFlyHHlnGLsxTv+TFyE9ciX7/eagFswp88ct0V32S9utfxwmwuBhRxojLSBlFal6HU51RPFesCNNGYSqce6rj3f++4ycvVOYWBTq48buG918rfOY2wU0FswCVCJ0rwsVBODzGipKV0gyo9IUq1YwwhfN1DxGsqJOFsy9v19Zba8QXmiXiEi7LIjfIMEdcmwy0CugrqrC0hJ2fp3rJpdifeAPuWU/HdWBWOv93Y2GLwBrwpRtwV3+S5pZbfbi4OWxE57KISUZZgt8AF3RXsAa/8Otw+onwny7veOvFypZFhRWhcYoRwc77uuDN9wkf+BfDX3/T0K4bvxEGOudG8HMWw40hvpjwa0FhGQJ86t2fk4WzX9KuTRtbQM29yueLK4GlIApqRjF4zPpEvAlxfuHN3Dz1Sy7B/OSV8OynQwe63PmbMiZh7c6BEXTRIFOQ626gu+qTNLd8HSeKbFr0V3KuDE9FsmKMUhmYdsAqnHic8nMvdrzjRY4TjlVYFdrWy4UJUtoGa1CFjfj6/YYPXCt8+huG6Zpg5h2VNXROM6Be85JfCXUUVsolUyCC9OyhgApUok4Wzrq8XZu21u+SGxJ8wCT7KzqGZjUyG8RLMsCRJcxkkhb+Od/nw+dl/7TOmjLKVU3mrPMbwWaDaUG+eAPNn3+C5mu34kSQxU0Y1cCUkVigsQZaJ+gKHHWU8vZLlHdepmw7QWENmhaqogCnRTHIOf+7XiNu2wHvv9bwqVsN66t4jbBC52QAb7tQDUxaoUVVMMi9+AAj1Y9M0ICzLmtXm86aPtmSMrcfs9RSrBv3ygTXv7SMqWvqSy/CvPmNcOH5XqlWQpXMmHFmqD3/p0QMo0ZsNth1qK69nvaqT7D89dtREapNk+hsnVO6FcfCovLm5wv/+SXKOdsU1pVpo9hAtDCapDdFU6GgHm6gC5GInVOohdt3eo34y1sNa8uCmYfKuOAjEhVFg+mLvtC5KO0xqsygDBVDJThZOPOydrXtrM2qOyma67NBl7HOsoW0gay0tIyxlvqSizBvuRJ9/vf7G1oOWaMxyQfJuPCkmhKSmI32LDrnMCLUi4Ytq6ssfvELHPz437Dv1u8GzMpQ1cobLnT80ks7vu8MganQTMEanQHyJd8WM+y+sJPdl1P/ympOoYLvPAj/84sVf3GLZXVZkQWoLXQuWfbSUeuoMi6p1JU54TMva9eazorJoILibX1MnAohYqsk8dZQvfB5mDe/CS56Dpiw8L2p0bToshE7R3UmpNwvkFFH3U1ZZI1tc6s8ZekBqmu/xNc/dROnT9b4tR+Ci89chaajXffyIVmUOqxm9T8nBEdmVrziRihUc0ANdz4IH7jW8Bdfs6wsgywotQ1RUxa4aFaXTiFzzhg3YQNCGCpmkNEF1kKymcE8mQqWlzEI1UUXYt/yJuTiC+ks6FLgghpTZPJOZxYB/3Vf6ittlTZsdiuctPYIZ68/zDPNXp568F4uWN3OGc1jyJEVajoqM6afFDmEziopJg0oIHMXBMObb1TBToCJcueDwge+WPHxWwyry2AWFGPAOSn9jGSM7kHsbkVdlcEYSR40R7ETvKBNi5muUb3wQuxPvREueQHOgiwHbMQME5mSmyOzqrE6m1iYcaUQp1hVKu2ojaPGMT10mG5thZX1liPrLcdYxbiMR6Qz+LhSakOM2nqjkTcICIiRGGAYE/xNA64xfO825U9/suUXLjP8/j/Dx28SmsZgJy6E45KhYFIwQ9KDK4Yhg2DACpOwCtp22JNPZP7Df0B19f+Gy16Ariqy5DVDjRlhN3kyZygTNJEBrLdRRUbBiFLhmGjHfLfGvFtjsYbNE8vixDCpeh+jBQw9ZAqKzjAzOmDKiUQIQod4gwjGCpUFN4V2GZ5+iuOjb4Nvvs/ysqd16FQxRUKaJKC8vvQobNk8IXnDQn7x6RROPZO18y+mfWQNs+KQ2i+8Mqp95ODqgO+T5Q+S6Dg59SYWSCUV+622TNwai6bl6AmY5YM88N17uWvnHlamLfN1hVg7oLIkmgzicxjNopaCJZO9PsHQs1gVCVuqagOm5vDehjP23MNFcw/jqONCR+Q3w6pUyoWuhml9rJkO7YgBPXKIbtfjtE1Du3lCtXUTsjiJgOmQlJvTcIrC9QwNmfU3f48Oox21MSzUlurAHh67+0us7LyNo5qDLLPCoT1Tzj92gXOP38zi/JwPAUPMXeAXWmJKZZlaZlVCR9CbOodYgyzMsX54jT137WTP9kc4qp2yf+nMYOsTHCEFymYyWxgSwJy20eP1KV7Mon8RWF9HjKITS7s0pT2yTrW5ptq6GTZP/Hu6UQFrXGcYNnRI+buIoDqFusKqUO9/gPbuf+HgAzdiV/YzL0pdV0zU4FzH9v2P8tjjj3D2sVvYdsIJzM8tgGtR18VawsjHSCJtzSYB5AuviBFkvqZZnrLn27t4ZPtempV1tKqoF4R1bNDaPGPKNj06WheFvcpXSKT0A3kfGKbyG7A+hbpGrH+odqmhWzqEPcprBJtq/zZXOsECK5EBlDvimgKVv3l7YB9u+400D30Dt7ofI4ZqbgGZTn0PhDoUoa4sTh279z/K0uOPcuKxx3D88SdRz82Daz0K2VPPRWbWn2fStkKILPM17WrD3tt38cg9u1lfWsPWFjtXeyhblZXWZOTeMTUmCnjWKFMVme8GjlBFfeWvmaJNA5MJvhvHJ2MKtEtTuqUGu6Wm2roJs+htobrBR8sGPjBbeCzI/gO0936bbs892OaghzkmC8j6csCDynquC7tYVxa04eD+3Uwf28fRx57I4gknU83PQ9cFybBl5CVSUG4KSuLchG69Zd+de9h71y7WDq9gK0s1X/s1CHbWAetaMFJDmTNjzoXeAjKTV224MFkRum840ukUpg1slpJ5JR4zUoH28Drt4XWqoybUJy5iNtWpV0JmmIG+8FGH+HnfAZp77qLb/SCwxmTOwmQeaVaRrsWpop0LhXIp8wXj1c6IUFU1oi0r+x+mObCPheNOYv7EU7Bz8+C6kJxkaG9sUQpxy9wEbTv2bd/HnjsfZuXAElVtqcPCu4DOSpawrXUmq66ZUe+G9O21knKtakNWTU6vE0GMQacNTNf8jccHIDXfAVJ5hLM9PKU7MqU6ep7qhAVksfbWrBvUoGsv8W7vAbo77qZ96CFUW2STxZg50JVgZrSInlKRxIUkMaONpGZGbG2ha1jb+zDNY/uYO+EU5k48BTOZeODPuRKWmFTgYP+O/ez+zsMsPXoYa4TJfOWXtkuNfGQOXYG1rjcvpvjMRNIKtessC6/GtO0yhIlYOwKuQ5qI58aYuyyoB82pvR1sDnmNsEdNqE9YRBYrrw2VIBZ0zwHa79xF++AutGthvgY7h7rGI60mi9kCE84hASLQEXXFSUYPCK8RNZgatGtY2/0g6wf2Mrf1FOZOOBkzmYO2RWoLCgceepzdd+ziyN7HESNM5mqcOpzLW6EoSMsivllr1VUx2SsrUoNKgiQGRRVrlipleKYutQGrj4KknSJrK7EdJ0+vy6ghBfVSeU3yGtFQHT2h2rqILh+m/dZdtDseRDsHCxNfAYl9BppR5EuYSrIER+N/JX4VmT8qsdvShMBb2ynrD+1k+sheJiedytwJJ3No92F23/Ewh/c8jghUcz4+cU6fgM2XcZUU1jsTE66NoZUQ6nvs3ccaGbWlSJ6M5G1FQNvC8nKaNrBByFbm/mFDAgOpOTSle3wVvnkjbnUV5idQE288rrfJpMFpbEvVLGRSBSdeGzRP5oq4IpQqe+nqXGgmNTBdp3v4fvbt2MP929exOKpJFeRvHJUMS7B57NI6Yd2VaICxQRjiZ5kBIS1V3scdiyK0q2u0K2tUlfVFB+dgddWbnzFqU1IFCyggu0Bt/GIZg8xPigioiNV7OnhgpaUu+aynN8AFDvFgGRkzUPsGcYlFcy0aRRxiwFaCW13DGqGaVDjVTKMlo+NQ0hP7+m+42VaFVWejT7SVpV1epV1dD7vmZtLkTS92PeXDWkNdV5hpw6UXPYvnPvcZTPceQMVgrYH11djKOaqVFj1e3qT1/xXJne3bQt2Q0UkxjkA1kqY01n2FfBhBzqbrcg0RyZrJdURglozZoRlBN7XT+ia72QCt5h0MGKBToXEeK1KFZs9+nvvs7+Wyi56FWZ9SVRXWGl8K1dRIaPL0s1tZoXn8IGuHDtHu38t555zBV/7+j/nFX/opZDqleewwpplmYPqgJC+aOaFxJ2GqoFm/CeNkICsV5tNVsoQw42Y6p3Foh2aMNNXkF9wAaIoDPqSkq7sM/3WpQy69flamnCWRrUKHxR08jGlb/ut7foavfPZPOO+c02kf2cP04GGaxw7Srqx5DlXoKavAq0t3+Ahvf9sVvPaHLmPadojr2HbKVuq65nd/411c+WM/yH/75f/OFw4exhhbdq3nRbQNO19KQqtnTHhm0pBJlOgdKWfpHa8LEVnX85NzzD1ann4TCP4jNXqrDHUuaJOM6xCpV20Mp+f0E0HppObQWsvLX3kJv/dr7+Dp550DKO/46dfx6le8GGcMk9rymc9+kQ/+8aeojloEdVTxxjvlxOOP4dynnMa0aRERNi9uom07qsrylLNO5fRTT0RXlgtdLjn/+iSM/6wJry/gF6TdVLSjoLZKxOvjJmjJ4EibFToUM+q4SGrw7pkKuYt1bgCLBuxLVMvny5iADACEVg2Ng+OPO4qTTjze+/vOcdwxR1NZgzqo64rjjtrsfakx0AXj17Ud5pjNvO8DV3HGs1/HuRddyfc89aX8xv/4MFVl+cjVf8e/e/7r+ZMPfxorDufcBs5XRt3kw9kSUfWzAn0Om6qUjUK9ORtR0iXjIEiGvWvKTDWbiiJ9f4CO+9WcZl2heZQlMiAmZ+oYX+OLUKutUk0W+Iur/56nXfh6/vBPPom1lt95/0d52tNeznmXvolznvs6fuMDV2GO3kLbuQDGZfiAqSoQwYpBN2/hwd37+Q8/86t86upr4OijqI87Bl1ZSfZPyrbTJ+x1yfuM40wdNxKlIa0wxv/qM0zXkyX7hRygeSXFM/F4VPsmwtyMSIJJlMH0ldQUknDNENiKjPrJGjVMnVIdfxQHVlZ457t+m3/+yjfo2gY55liqhQVc3Xphci72TlRl1SgAS12HPWoz13zuOjiyzNzp23CqtOsrVKurAVmUkgo2XOhicJOOTVRADEUlpU15M2BRU9RRe5MOm38y4n9RylAJTPkE/sfiUCDKFuQ3TSGwDGjlfeUox4BEFSPK1FlaDDQdk0mNnLyVaz7xOTh6EbtlEde2OXU0A+yKGrS3r2IM7cEjvPqHX8yb334l6/sO0KxPsXWNrq+m6VGxOduMEo0y+pEBLm2gspmHNem9mjWta9HQk/F4Qpk0aELBplGy/uG+quZiF6fOagyM7LYNewjHQ9U05QRGYKoG5wxVXTFdbVh/5DF+9l0/zhWvfgndgUM+V+hcQG2zxhDJHtJoh7QtRjtYX+GMU7bysT/8Va7+2G9x2tZjaR87hFmfelg3a9NRTMb9z+Y+FHthBpNrbJawmaxQnPrT0mA/yUnmvimwGIHT14Nn09SRrJteBiMGVP2iSK5lg/E3MwYdpIDBf/a0s4Bh+tghztq2lU99/Hf50O/9CqefcgKVKHN1xXxtqY0pNNoAVFWFO3SE9737Ley9/Rruv/mv2LPzS7zvPf+Rpm1504+9kntv/ive/o430B06iMEVhQ2J7fqpeWFIoI2Za+i+TFFQmThFuy5m0JSXuk3ydopeBFX7OW9lUZxR8xRZE7VPWlzIFqXo7p9RjhyOfZI0naUVAytr/PzbX8/2r3+G1//oS2mahl9/z9t59OHrefDWv+XRO/+B3/zlt9IdOkJV2VCQ0VBuqyz37dzFV265nWnbIm3LmWedyoXPfgYAd9xzP/c/sBvaBtquB4o2KOVlbZsBs1VJ/WYqglg7iGH7YUmuIAYnppwZzGLxG+6QVGsognxJbRpDzplkjkP8BohoQSVULQM0VQ2E3jF/SFBWO4HKctt3tnPtl7/Gyy57PnVdc9PXvs327+7EVBVWDN+6Yzsy8TUFwVPhaTuH3bzIxz7+WT72kc9AXcHBR/nZd72NZ3zvU3nPr/8R/+sjf41bWqI+56l0zRTm5zLhljFffhCiyqDw7+GIQUKhAX4Wl/qxnCaejZiCUNQ3lbs+7DT5PNIZQ5k0EWULqEoHLMBMe0XG2bxo2cAoAkuNQFVzw03f4gde805+/PU/wPt/59184m/+iQ/9/ofg6BM8Q3huHru4QNcpleCjIEFRp9SLi8iWRYwYurl5vn3PDp7/yrdy+023Y44/luqYo70TbluQTZEtp6Oqe5n2e4k2JVSdSXRqDO9Jufk8iQCHu3JsjEZ/EAxUDzr1Q0OKGYBD8FDLArXiNS/3O6qjQSMFl04opi+uOwtOmd+ySKvC1Vf9HTd8406OP3YL1cmnYefmPOThfB7Vh/JVzgTrtPX9eOrV6atf+w4AkxOPp+ucj5CaBpomdL24nPExHpKXTzIZ4inWZk1t5ZRCcqq8CIIt07vepKgr4/5sgxVGiK2ROAmOUOZmNKWmKNSbcBc6LjgNmCPLnQn4lF+n+sQT2LFzFzt2gCzM45o28/9pjSrNR0TG5gFB1FEvzANC27pUH+46aKZPMGpgEGVks96KTjJTzagYSZF99fUIh2c0qBgwNvVkZaGryXg8MoLW06akzuaUM6Sii442Q0bIUUbk7XmjCktdlcmd0HYtdm7irxTIsf24tj5oiNTEFDZKpPCp+BtzTnPqGHSdt8fGlyhnToQsOsxdCrvyBQ9Zd1m4zuGA0PrR0+eMBFoJGe1QZrDgsi5ZMzuolxljcSSPwooeZS01IOsZVqBDWLBkfcv+maVPArVv7PbRYYwC+9A/yYUr0MR+p1Vcsn8i6HQde8sNWAVd3BJHyfQmSHMOTD/AQ4ZRdBaG6oz4vDcjGtpkTYhojNeAXvonE8OkyiOefDqXxgVMVEAtWpiHo9Ak1ACik85o7GnqiV+pVg0Toxw/abj98GZuOXg0Yjov2ZKCZ+3xLMmh9bQa1ew5aDq7xKiK1hO6j34Ie+MNmNdcSfe8i3CVhdUVr97GpIYFIVH1ht7ZGs+02KiUmfE6NTANPFnOV67mJ5YDewxWDadvdWxqHdqSxgnMqE8X40UiK47YI5waNlwInUu4xdcNDBPTsbl2PLCywP956FT+du/JrHcGax0OMxq8o6MsImlbxcykyfuAooaZcXrcpk24u7+D+c1fwT7zudjXvpHu+y/EicLaipfYHO2chZKGqthodGceVWUTqhwK8zW1Vhze2XD3rWvsuMdQcQzPO2fCjz7jMZ5z0pTN6tD1bGJ7Pyei6H0w0QcMi0VadCKHsFW9qalQjq0b9q3P8ZEHt/GXu0/m0Po8pvJ9yAX3M5qirDI3cNwKyPzZl7fr09bKYNApWbcHcTR9FivbMDdoeQljLea5F6GveyPd+RfgmimsrUX6yoiNayyyfAS+dXMG+YJq57mn4qDqEGmwMmVuvmWLHmFuxwOs3HQfj91zhG5dMJMwP2JqqCYtF511hB+/4ACXnnaQzTSsrSm1UyaiWHXY0ArVD/YzRplODfc+4DGwfgFzoK9T77C3VB1Hupr/u+dkrnr4FPasbIaqpZYOxUaaVALtXMp7DDDDmac+4dglqanA0Q/UwDuO2O3djyzuNdsGut3KMmYyh33R5bjXvoH2nKeh03U/FyAbou15poKsLMNtt4TeXiH17XdAi1oHixW1rDPZcR985XbW7t5D14CZ2NCNkkoLzoGbGrAdLzrjCD99/j5eceZjbJGG5TUL6jei7/w3vkOFtXXh3gdsNngwAZMAW6qGqbP84yNb+ehDp3Hfkc1QOSZGfUNfEVmarAFE4+CP4eEP/SZXok42nX15u7rehh6x2SF7lImM7i398Imo1dYzkZdXMJsXMZe/HH3NG2jPOAtdW/a5g7FhAwyyugK33YzSZcFeh9LCwhzGCvbB++CrX8Pd8wDd1GHma/9AG3B1rPGS3E19tPT8bYf5+Qt28yNnPcom4zgy9XWFKgiUNcrKmuG+nSaKWxcWfnPVoghf3H8sH33odG4/dDQYqE0bOhYKAk9WRcvqznE3yhH9EhBba9TJprNf0q6tNzYRelNHnSCx82TMgMugApMVvm2/EUcwxx2P+cHX4n7oNbQnnQTLS55bZCtkOoXbbkK7Jk3Bnasw0mEe2oncdAvu7vsCaWs+zalTBlPOxz/3stROveY9/5RD/MIFu/mRsx9lwShH1r2fm1jH8rLhvod9VaxD2GQ7aoGbHz+Gjzx4Gl997FgQoa668IiS0fglWYd+8HeWx8TQO5szlGuMFZxsOuvydnXa+g0I7ahpA4cd8zr4VwchZhYxGAtNg6wsYbedhrz6x+he/sN0W7bAyrLPqL95M9qsw8K8z1J37oCbvoJ+9z60dTA3l7r8Zg1ifZKvfjJe21hw8MLTDvPuC3bxqrMepUJZbeHwkuW7DwsLpmPOKt8+vIWPPXQ6X3j0BK8tto0lzvL6/fc66i3S0XkpOiMW0dAnfNZl7eq0sSanw6mUJ62IjCh3OmgpLtkPLoBofmyBNlNkbRX7Pecir7uS9sUvRa2Fr90A3RS762G46avo3Xd5iZ+f92rtun99N6UkFDP5LHpnByhNUwHKZace5L88cxevPOsAy4dhx0OwY3WRP3/oVP7+kRNpugpbtYHvs3FZJqG+Ja9IM+4nBbuwRwUM6rv78w0wM6bGSpxJlYZhd6kBIbNvUrCFtWQm9uzqtTVM02Cffj565VvQA3uQf/4n3PZ7/ND2ubkwZ9Px//OVBnpnM88woSKm2CBb7dQnga88+1F+5uzdfPa+Y/jk7m0sNRWm7rAonaZesWIi/IAQLH2SmM1JcoPxrjKYzkWYL1T1G7A27azIADTrx4tFuoimY6XykzOyInUqsm/Qld13UK8sIfUEmUxwyyuwsFC+2OmMBd2okbX8dZyoooOxar3whOjHIXRT64uyYsB01OKiE2Y4fTediVVijj2EoyVYGLG1qAhpcEevKZXBVeV4dQ1TnfqmfkdZI3LZFCiKJgQfhdkRtJjP/tcQN8omz43RtvNTUPrBG5K3plAcZqVD2FKGA8UTbVFc1mwo5ew5zcxKPemH/3kIodMxOBjpkwPGhORQebh2PvsiZwfI4EgVyfhUlQ7LhhlVJOYAxXQRM6NapyVvhiE5Oh3XICLezvfvcV1BmMqjnBEFeND0HYc05dQU1XJmg/Yz73K4zP/bPcEkWRHJ29SLSVQ6rAkPKmS9qfLYU3Z4kEua1ENUJnHcXUYrcNm0xLwiZLIGg7y3edY0ckaH56SZnGlWfzEnMLOXPT0xPzmv3HSTmYiANmZzmt1wRnikt884iGf2hIQAgZdmLEq/Dg92KCdsiUgxzrOMiJKGmiQvNi6mbHAykUdJ/Ua5J534kM/s77XBRWQnZ0lInHNVdqyXG1aeOZTjKjI4yaKfKR3bhco+/VFX6IYt+sWY/tChE8uQmo10S2M4hfG0yLCb0WSnyEn632QQhgwYCgEj0RFJaVBB0uxCWkYFBBZ8P6k8J/DKYES59seQ6Bizz5nTqRxYHrbWc38K5prIDMBxXHwZFw20PBFN8zPMXBxWpUVnfD4YVmLhJo33NMUQfDOaX5Bx32NdIIOntKdiyPh0JBm4bNF89DEFsKeF35lRF5t1MolQOLtZBCvBkU8DVhn33uejLjemUWaNHNl6DA+LQ102oyJphMufWwfTWSQN/q4ycnGgdcw+DG2Y+s9qbFahOBlD+1Mpinn/ZMzm3pbPGieTDW1iSKgan9klmh85KKkVVHNJ1uxwHRPPisxpkDmzRYt/NU690sHRJBSTf7PzAooDYnugU/ITpMQ4dU15DGCAICjVPB1GMwbpcn6mzKjwbkzUHVPckwUbNHzNBAp11CeSjo0qTywrKJSjo01kMJR7PD9B4uLlBwu52SdkFEf16niqYjTVTM102t5vjEVEVEUKOJV8xIuOIW3Jj4sY1FMzVzA6PXAjXzLgs8xmvc84PywSGDVz3KpPPBqqGFc2vKN86rqUZzJFxt4M4WBGElegyAEmEVTE0KnebzDm3hDbZ9vpEqMtX49sM4qpK6k7qTAl+XkB8efST88+1EEGrPXBnJ9RpCGzj04UlQ0+Ohsbg4vd41JUl4enKWnkn8pG+i2zGlIkc8rxvf0ol3sNyvVxkKAOsA4pp5H2pqEYeZ834g3NQdb6n3eUFyNq/hXzy3SDOgXZEYiRbaBabO5GuZaQ4Pa88340hjk/r2zg+xw6Og9hVEuRFLJHODsZmeuNc3we7aYSW1ZCNbTHPjQ7LVvTZXmi8n0u3SKlWc3r3PlINZ190I8MTubbaINyXqgMPtdjQDqbfxQOlpM8Vi/mHpoepQktrDkvLztRb/gMWZut5KNqfIJmcO3UOfN5w97r71L0y4hRDTPk+8bmdPZEzlS2aUj2jN1WGZgfmXFqhswekJBM3HgEAcLMEzjY6KhNGeQBOut4lBLDz6d6yfCZ4gFxqVlK8hByoHH96yXvjZAAPBmrCF9m7/V3mWCR/ggRGTvRcWdK37ismaTP0oXyfbNn1KjMCnQ0bj4zzYiU9zhouFDK6ScxgzYy7uqX/IAGM2D3lQfRzUocdGhah/wy2dD5izj5o5gPdxP5PN10u+eM+5GveeSjUtr1QVg/c2E2stmjg3yGiyhJrYuSw4wzIkXzswkGkdigUXzDBRlyeEQGk3RkxgFbMo7O5InVMtyrE7FWu2Z7N5HPB9bUFYad161hzDtDocXJoCNxcNL4Ezo2nsRhztaQXNL9xBPdMNgbNPz9Wwo2ygZalQUTfTts1oSoMtvPlcjdjGfLTgQLAuLUGMSYd7LzujW4wli4U+EKq4f/YbvZfPrp2Po5uLZRESuSnf6QRcT5qkgxZ27GKXY6PmqkLO6HmF2ycC2cLDyr91KzTkodaGIBX8vQpI0Pu56VF5ax/OC+n+AzdHDeWBGC+1c02EmtXfMRt+v6P+jPcc5e817h0i8Zs11vEGOfp9o1CLXMyKSUwbD8J0mqJIvVZRToyeyxwhtMus1PJJIsAknjgkt6vA6uozPC36FEj6bryuA5dYYWbJDshSduMHWt2t7svoeLue7FDt43soqe3HLSC7YaO/kClb2AcK68D/FcItxGB+lCDC4zDjAxRQ10MI16MAc/YSw587h8kLGfES3H0pTzZDTWrlUojpmimC80NIk6wpqKA0WLwdODIanMmIOg2oita7r2W103fRn7btyfKlBlX6mD9wr7bnzEue6lOHejmLoWpfNAUd985wonqMPzRTUVeERdmOiQHz7o4sGd+aSWHAZPeAmjMGlcACmTwb4RUKV01unILA3zJjQ7UMtl8MoQRQ2lWqdxjqmoFiipzAo0PImpEzup0e7GznUvZd+Nj8B7ZdhPPqLT+Bc8u7anbvkgxrzVZyFdF9BJIyKi/ckVEd+X0ZnDoyPB8xn2RY1UslPlzWDCueaU4Sc8PqQYvy9hClio6aZ+8aDNfa4Tq15aFtcLTKw4rSYBlirDaewK6vzAKeu7Bpz7s27XkXfArU0xr/JJjHd8od122asQ/W2MfXqauuc7tvyAQpGRlZYMpcwObxuWE/P5D5qRweg5qX3CLyYLOTVC2APiZKys5cdeKS4rhJesNdHQc9BzXfvrZMyGongj6Sz7rGNTEw1ADMYiGJy2d4i493QPXX/NcE0LOuUTZfdwhdUjn7tbjzvzo6bT2xR3tMDpGFsLYkREcmBiOGtheChnWVzJZv0Uh9zo+ORY1dkF8tEJlalAmLirWpxRqSPALhYUByVEjQeAJt9UMjM8IcAIYoyIEXDrIvov6vRXXKW/qA9ef4ePdu7cMGaWJ4+efbgUfzz14vMrYy93Ki9C2/Mmtj5bDBONlZOsjqpPMhN2MLJ4iOUzUPyhr1dKEpggTzg2R+MomxKjH56gLqOKW3mMVkZ8mE7bdgfG3mWULwvdtc2uG27fcO1mfP0/cyd8BSjPCPkAAAAASUVORK5CYII=';

	const TRANSLATIONS = {
		en: {
			'cube_merge.title': 'Cube Merge — merge cubes',
			'cube_merge.description': 'Right-click cubes or folders (or use the Outliner toolbar button) to merge them into one object while fully preserving appearance, geometry and UV; on split and export they become regular cubes again.',
			'cube_merge.about': 'Made for Minecraft modders (Java Block/Item, GeckoLib Modded Entity and other formats with cubes).\n\nMerge into one object: select cubes or folders with cubes and press "Merge into one object" (right-click the selection or use the Outliner toolbar button). All cubes in the selection (including cubes inside selected, nested and multiple folders) are replaced with one object that keeps the same look, textures, geometry and UV; it stays in the folder of the first cube (in rigged models, in the nearest common parent of the original cubes). The original cubes are stored inside with their folders, order, UUIDs, names, position, size, rotation, pivot, Box UV and per-face UV.\n\nIn the editor the merged object is a temporary Mesh container that preserves geometry, Box UV and per-face UV exactly. Right-click the merged object → "Split back into cubes" restores all cubes to their original folders with their previous settings and UUIDs, so animations and bindings keep working. On export the plugin temporarily substitutes the original cubes automatically, so the exported model is the same as before merging and contains no meshes.\n\nIf you move, rotate or resize the merged object, the changes are applied to the original cubes on split and export.\n\nIn animated rigs the merged object is attached to the nearest common parent of the original cubes, so it does not follow an unrelated bone when scrubbing the timeline.',
			'cube_merge.action.merge': 'Merge into one object',
			'cube_merge.action.merge.desc': 'Merge selected cubes or folders into one object preserving appearance, geometry and UV (exports as cubes again)',
			'cube_merge.action.split': 'Split back into cubes',
			'cube_merge.action.split.desc': 'Restore the original cubes from the merged object',
			'cube_merge.undo.merge': 'Merge cubes into one object',
			'cube_merge.undo.split': 'Split back into cubes',
			'cube_merge.message.old_version': 'Cube Merge: a newer version of Blockbench is required'
		},
		ru: {
			'cube_merge.title': 'Cube Merge — объединение кубов',
			'cube_merge.description': 'ПКМ по кубам или папкам (и кнопка на панели Outliner) объединяет их в один объект с полным сохранением вида, геометрии и UV; при разъединении и экспорте снова становятся обычными кубами.',
			'cube_merge.about': 'Плагин создан для моддеров Minecraft (Java Block/Item, GeckoLib Modded Entity и других форматов с кубами).\n\nОбъединение в один объект: выделите кубы или папки с кубами и нажмите «Объединить в один объект» (ПКМ по выделению или кнопка на панели Outliner). Все кубы из выделения (включая кубы внутри выделенных папок, вложенных папок и нескольких папок сразу) заменяются одним объектом с тем же внешним видом, текстурами, геометрией и UV; он остаётся в папке первого куба (в моделях со скелетом — в ближайшей общей родительской папке исходных кубов). Исходные кубы запоминаются внутри вместе с их папками, порядком, UUID, именами, положением, размером, поворотом, pivot, Box UV и per-face UV.\n\nВнутри редактора объединённый объект — временный Mesh-контейнер, который точно сохраняет геометрию, Box UV и per-face UV. ПКМ по объединённому объекту → «Разъединить обратно на кубы» возвращает все кубы в их исходные папки с прежними параметрами и UUID, поэтому анимации и привязки не ломаются. При экспорте модели плагин автоматически временно подставляет исходные кубы в их папки, поэтому экспорт получается таким же, как до объединения, и в экспортированном файле нет мешей.\n\nЕсли объединённый объект двигали, поворачивали или меняли ему размер, изменения переносятся на исходные кубы при разъединении и экспорте.\n\nВ анимированных моделях объединённый объект закрепляется за ближайшим общим родителем исходных кубов, поэтому при перемотке времени он не следует за посторонней костью.',
			'cube_merge.action.merge': 'Объединить в один объект',
			'cube_merge.action.merge.desc': 'Объединить выделенные кубы или папки в один объект с сохранением вида, геометрии и UV (при экспорте снова станут кубами)',
			'cube_merge.action.split': 'Разъединить обратно на кубы',
			'cube_merge.action.split.desc': 'Вернуть исходные кубы из объединённого объекта',
			'cube_merge.undo.merge': 'Объединить кубы в один объект',
			'cube_merge.undo.split': 'Разъединить куб обратно на кубы',
			'cube_merge.message.old_version': 'Cube Merge: требуется более новая версия Blockbench'
		},
		uk: {
			'cube_merge.title': 'Cube Merge — об\'єднання кубів',
			'cube_merge.description': 'ПКМ по кубах або папках (і кнопка на панелі Outliner) об\'єднує їх в один об\'єкт з повним збереженням вигляду, геометрії та UV; під час роз\'єднання й експорту знову стають звичайними кубами.',
			'cube_merge.about': 'Створено для моддерів Minecraft (Java Block/Item, GeckoLib Modded Entity та інших форматів з кубами).\n\nОб\'єднання в один об\'єкт: виділіть куби або папки з кубами й натисніть «Об\'єднати в один об\'єкт» (ПКМ по виділенню або кнопка на панелі Outliner). Усі куби замінюються одним об\'єктом із тим самим виглядом, текстурами, геометрією та UV; він залишається в папці першого куба (у моделях зі скелетом — у найближчій спільній батьківській папці оригінальних кубів). Оригінальні куби зберігаються всередині разом із папками, порядком, UUID, назвами, позицією, розміром, поворотом, pivot, Box UV і per-face UV.\n\nУ редакторі це тимчасовий контейнер Mesh. «Роз\'єднати назад на куби» повертає куби в їхні папки з попередніми параметрами та UUID, тому анімації й прив\'язки не ламаються. Під час експорту плагін автоматично підставляє оригінальні куби, тому експортована модель не містить мешів і збігається з моделлю до об\'єднання.\n\nЯкщо об\'єкт переміщали, повертали або змінювали йому розмір, зміни переносяться на куби під час роз\'єднання й експорту.',
			'cube_merge.action.merge': 'Об\'єднати в один об\'єкт',
			'cube_merge.action.merge.desc': 'Об\'єднати виділені куби або папки в один об\'єкт зі збереженням вигляду, геометрії та UV (під час експорту знову стануть кубами)',
			'cube_merge.action.split': 'Роз\'єднати назад на куби',
			'cube_merge.action.split.desc': 'Повернути оригінальні куби з об\'єднаного об\'єкта',
			'cube_merge.undo.merge': 'Об\'єднати куби в один об\'єкт',
			'cube_merge.undo.split': 'Роз\'єднати куби назад',
			'cube_merge.message.old_version': 'Cube Merge: потрібна новіша версія Blockbench'
		},
		de: {
			'cube_merge.title': 'Cube Merge — Würfel zusammenführen',
			'cube_merge.description': 'Rechtsklick auf Würfel oder Ordner (oder die Schaltfläche in der Outliner-Leiste) führt sie zu einem Objekt zusammen und erhält Aussehen, Geometrie und UV vollständig; beim Trennen und Export werden wieder normale Würfel daraus.',
			'cube_merge.about': 'Für Minecraft-Modder erstellt (Java Block/Item, GeckoLib Modded Entity und andere Formate mit Würfeln).\n\nWürfel oder Ordner mit Würfeln auswählen und „Zu einem Objekt zusammenführen“ ausführen (Rechtsklick auf die Auswahl oder Schaltfläche in der Outliner-Leiste). Alle Würfel werden durch ein Objekt mit gleichem Aussehen, Texturen, Geometrie und UV ersetzt; es bleibt im Ordner des ersten Würfels (in Rig-Modellen in der nächsten gemeinsamen übergeordneten Gruppe der Originalwürfel). Die Originalwürfel werden darin mit Ordnern, Reihenfolge, UUIDs, Namen, Position, Größe, Drehung, Pivot, Box UV und Per-Face-UV gespeichert.\n\nIm Editor ist das zusammengeführte Objekt ein temporärer Mesh-Container. „Zurück in Würfel trennen“ stellt alle Würfel in ihren Ordnern mit den bisherigen Einstellungen und UUIDs wieder her, sodass Animationen und Bindungen erhalten bleiben. Beim Export setzt das Plugin automatisch die Originalwürfel ein; die exportierte Datei enthält keine Meshes und entspricht dem Stand vor dem Zusammenführen.\n\nWenn das Objekt verschoben, gedreht oder skaliert wurde, werden die Änderungen beim Trennen und Export auf die Würfel übertragen.',
			'cube_merge.action.merge': 'Zu einem Objekt zusammenführen',
			'cube_merge.action.merge.desc': 'Ausgewählte Würfel oder Ordner zu einem Objekt zusammenführen und Aussehen, Geometrie und UV erhalten (beim Export werden wieder Würfel daraus)',
			'cube_merge.action.split': 'Zurück in Würfel trennen',
			'cube_merge.action.split.desc': 'Die ursprünglichen Würfel aus dem zusammengeführten Objekt wiederherstellen',
			'cube_merge.undo.merge': 'Würfel zu einem Objekt zusammenführen',
			'cube_merge.undo.split': 'Würfel wieder trennen',
			'cube_merge.message.old_version': 'Cube Merge: Eine neuere Blockbench-Version ist erforderlich'
		},
		es: {
			'cube_merge.title': 'Cube Merge — unir cubos',
			'cube_merge.description': 'Clic derecho en cubos o carpetas (o botón en la barra de Outliner) los une en un solo objeto conservando por completo el aspecto, la geometría y las UV; al separar y exportar vuelven a ser cubos normales.',
			'cube_merge.about': 'Creado para modders de Minecraft (Java Block/Item, GeckoLib Modded Entity y otros formatos con cubos).\n\nSelecciona cubos o carpetas con cubos y pulsa «Unir en un solo objeto» (clic derecho sobre la selección o botón en la barra de Outliner). Todos los cubos se sustituyen por un objeto con el mismo aspecto, texturas, geometría y UV; permanece en la carpeta del primer cubo (en modelos con esqueleto, en el ancestro común más cercano de los cubos originales). Los cubos originales se guardan dentro con sus carpetas, orden, UUID, nombres, posición, tamaño, rotación, pivot, Box UV y UV por cara.\n\nEn el editor el objeto unido es un contenedor Mesh temporal. «Separar de nuevo en cubos» devuelve los cubos a sus carpetas con sus ajustes y UUID anteriores, por lo que las animaciones y vínculos siguen funcionando. Al exportar, el plugin sustituye automáticamente los cubos originales; el archivo exportado no contiene mallas y coincide con el modelo anterior a la unión.\n\nSi moviste, rotaste o cambiaste el tamaño del objeto, los cambios se aplican a los cubos al separar y exportar.',
			'cube_merge.action.merge': 'Unir en un solo objeto',
			'cube_merge.action.merge.desc': 'Unir los cubos o carpetas seleccionados en un solo objeto conservando aspecto, geometría y UV (al exportar vuelven a ser cubos)',
			'cube_merge.action.split': 'Separar de nuevo en cubos',
			'cube_merge.action.split.desc': 'Restaurar los cubos originales del objeto unido',
			'cube_merge.undo.merge': 'Unir cubos en un solo objeto',
			'cube_merge.undo.split': 'Separar de nuevo en cubos',
			'cube_merge.message.old_version': 'Cube Merge: se requiere una versión más reciente de Blockbench'
		},
		fr: {
			'cube_merge.title': 'Cube Merge — fusionner les cubes',
			'cube_merge.description': 'Un clic droit sur des cubes ou des dossiers (ou le bouton de la barre Outliner) les fusionne en un seul objet en conservant aspect, géométrie et UV ; lors de la séparation et de l\'export, ils redeviennent des cubes normaux.',
			'cube_merge.about': 'Créé pour les moddeurs Minecraft (Java Block/Item, GeckoLib Modded Entity et autres formats avec cubes).\n\nSélectionnez des cubes ou des dossiers contenant des cubes et cliquez sur « Fusionner en un seul objet » (clic droit sur la sélection ou bouton dans la barre Outliner). Tous les cubes sont remplacés par un objet gardant le même aspect, les textures, la géométrie et les UV ; il reste dans le dossier du premier cube (dans les modèles riggés, dans l\'ancêtre commun le plus proche des cubes d\'origine). Les cubes d\'origine sont conservés à l\'intérieur avec leurs dossiers, ordre, UUID, noms, position, taille, rotation, pivot, Box UV et UV par face.\n\nDans l\'éditeur, l\'objet fusionné est un conteneur Mesh temporaire. « Séparer à nouveau en cubes » restaure les cubes dans leurs dossiers avec leurs réglages et UUID d\'origine, les animations et liaisons continuent donc de fonctionner. À l\'export, le plugin remplace automatiquement les cubes d\'origine ; le fichier exporté ne contient pas de maillages et correspond au modèle avant la fusion.\n\nSi l\'objet a été déplacé, tourné ou redimensionné, les modifications sont appliquées aux cubes lors de la séparation et de l\'export.',
			'cube_merge.action.merge': 'Fusionner en un seul objet',
			'cube_merge.action.merge.desc': 'Fusionner les cubes ou dossiers sélectionnés en un seul objet en conservant aspect, géométrie et UV (ils redeviennent des cubes à l\'export)',
			'cube_merge.action.split': 'Séparer à nouveau en cubes',
			'cube_merge.action.split.desc': 'Restaurer les cubes d\'origine depuis l\'objet fusionné',
			'cube_merge.undo.merge': 'Fusionner les cubes en un objet',
			'cube_merge.undo.split': 'Séparer à nouveau en cubes',
			'cube_merge.message.old_version': 'Cube Merge : une version plus récente de Blockbench est requise'
		},
		pl: {
			'cube_merge.title': 'Cube Merge — scalanie sześcianów',
			'cube_merge.description': 'Kliknięcie prawym przyciskiem na sześciany lub foldery (albo przycisk na pasku Outliner) scala je w jeden obiekt z pełnym zachowaniem wyglądu, geometrii i UV; przy rozdzielaniu i eksporcie znów stają się zwykłymi sześcianami.',
			'cube_merge.about': 'Stworzony dla modderów Minecrafta (Java Block/Item, GeckoLib Modded Entity i inne formaty ze sześcianami).\n\nZaznacz sześciany lub foldery ze sześcianami i wybierz „Scal w jeden obiekt” (kliknięcie prawym przyciskiem na zaznaczenie lub przycisk na pasku Outliner). Wszystkie sześciany zostaną zastąpione jednym obiektem o tym samym wyglądzie, teksturach, geometrii i UV; pozostanie on w folderze pierwszego sześcianu (w modelach z kośćmi — w najbliższym wspólnym rodzicu oryginalnych sześcianów). Oryginalne sześciany są zapisane wewnątrz wraz z folderami, kolejnością, UUID, nazwami, pozycją, rozmiarem, obrotem, pivotem, Box UV i UV dla każdej ściany.\n\nW edytorze scalony obiekt to tymczasowy kontener Mesh. „Rozdziel z powrotem na sześciany” przywraca sześciany do ich folderów z poprzednimi ustawieniami i UUID, więc animacje i powiązania działają dalej. Podczas eksportu wtyczka automatycznie podstawia oryginalne sześciany; eksportowany plik nie zawiera siatek i odpowiada modelowi sprzed scalenia.\n\nJeśli obiekt został przesunięty, obrócony lub przeskalowany, zmiany zostaną przeniesione na sześciany przy rozdzielaniu i eksporcie.',
			'cube_merge.action.merge': 'Scal w jeden obiekt',
			'cube_merge.action.merge.desc': 'Scal zaznaczone sześciany lub foldery w jeden obiekt, zachowując wygląd, geometrię i UV (przy eksporcie znów staną się sześcianami)',
			'cube_merge.action.split': 'Rozdziel z powrotem na sześciany',
			'cube_merge.action.split.desc': 'Przywróć oryginalne sześciany ze scalonego obiektu',
			'cube_merge.undo.merge': 'Scal sześciany w jeden obiekt',
			'cube_merge.undo.split': 'Rozdziel z powrotem na sześciany',
			'cube_merge.message.old_version': 'Cube Merge: wymagana jest nowsza wersja Blockbench'
		},
		zh: {
			'cube_merge.title': 'Cube Merge — 合并方块',
			'cube_merge.description': '右键点击方块或文件夹（或使用 Outliner 工具栏按钮）可将它们合并为一个对象，并完整保留外观、几何体和 UV；拆分和导出时会恢复为普通方块。',
			'cube_merge.about': '为 Minecraft 模组制作者打造（支持 Java Block/Item、GeckoLib Modded Entity 及其他方块格式）。\n\n选中方块或包含方块的文件夹，然后点击“合并为一个对象”（右键选中项或使用 Outliner 工具栏按钮）。所有方块会替换为一个对象，并完整保留外观、贴图、几何体和 UV；该对象保留在第一个方块所在的文件夹中（在骨骼模型中，保留在原始方块的最近公共父级中）。原始方块及其文件夹、顺序、UUID、名称、位置、大小、旋转、枢轴、Box UV 和逐面 UV 都保存在对象内部。\n\n在编辑器中，合并后的对象是临时的 Mesh 容器。右键选择“拆分为方块”可将所有方块恢复到原文件夹，并保留之前的设置和 UUID，因此动画和绑定不会损坏。导出时插件会自动替换回原始方块，导出的文件不包含网格，与合并前一致。\n\n如果移动、旋转或缩放了合并对象，拆分和导出时会将这些更改应用到原始方块。',
			'cube_merge.action.merge': '合并为一个对象',
			'cube_merge.action.merge.desc': '将选中的方块或文件夹合并为一个对象，保留外观、几何体和 UV（导出时恢复为方块）',
			'cube_merge.action.split': '拆分为方块',
			'cube_merge.action.split.desc': '从合并对象恢复原始方块',
			'cube_merge.undo.merge': '合并方块为一个对象',
			'cube_merge.undo.split': '拆分回方块',
			'cube_merge.message.old_version': 'Cube Merge：需要更新版本的 Blockbench'
		}
	};

	function installPluginIcon() {
		if (typeof Plugins === 'undefined') return;
		const plugin = (Plugins.registered && Plugins.registered[PLUGIN_ID])
			|| (Plugins.all || []).find(entry => entry.id === PLUGIN_ID);
		if (!plugin) return;
		plugin.hasImageIcon = () => true;
		plugin.getIcon = () => EMBEDDED_ICON;
	}

	function setupTranslations() {
		if (typeof Language === 'undefined') return;
		for (const code in TRANSLATIONS) {
			if (typeof Language.addTranslations === 'function') {
				Language.addTranslations(code, TRANSLATIONS[code]);
			} else if (code === Language.code) {
				Object.assign(Language.data, TRANSLATIONS[code]);
			}
		}
	}

	function tr(key) {
		if (typeof tl === 'function') return tl(key);
		return (typeof Language !== 'undefined' && Language.data && Language.data[key]) || key;
	}

	setupTranslations();

	let mergeCubeAction = null;
	let splitAction = null;
	let cubeDataProperty = null;
	let meshDataProperty = null;
	let wrappedCodecs = [];
	let flattening = false;

	function isZeroRotation(rotation) {
		if (!rotation) return true;
		return Math.abs(rotation[0] || 0) < EPSILON
			&& Math.abs(rotation[1] || 0) < EPSILON
			&& Math.abs(rotation[2] || 0) < EPSILON;
	}

	function hasMergedData(element) {
		return !!(
			element
			&& (element instanceof Cube || (typeof Mesh !== 'undefined' && element instanceof Mesh))
			&& element[CUBE_DATA]
			&& Array.isArray(element[CUBE_DATA].cubes)
		);
	}

	function cloneData(value) {
		return JSON.parse(JSON.stringify(value));
	}

	function roundFloat(value) {
		return Math.round(value * 1000000) / 1000000;
	}

	function roundCoord(value) {
		return Format.integer_size ? Math.round(value) : roundFloat(value);
	}

	function getMergeableCubeSelection() {
		if (!Modes.edit || flattening) return null;
		const cubes = [];
		(Outliner.selected || []).forEach(element => {
			if (element instanceof Cube && !cubes.includes(element)) cubes.push(element);
		});
		const selectedGroups = (Group.multi_selected || []).filter(group => group instanceof Group);
		let invalid = false;
		selectedGroups.forEach(group => {
			if (typeof group.forEachChild === 'function') {
				group.forEachChild(child => {
					if (hasMergedData(child)) invalid = true;
					if (child instanceof Cube && !cubes.includes(child)) cubes.push(child);
				});
			}
		});
		if (invalid) return null;
		if (cubes.length < 2) return null;
		if (cubes.some(cube => hasMergedData(cube))) return null;
		return cubes;
	}

	function getOutlinerOrderMap() {
		const ranks = new Map();
		let counter = 0;
		function visit(node) {
			ranks.set(node, counter++);
			if (node && Array.isArray(node.children)) {
				node.children.forEach(visit);
			}
		}
		(Outliner.root || []).forEach(visit);
		return ranks;
	}

	function getMergedCubesToSplit() {
		if (!Modes.edit || flattening) return [];
		const result = [];
		(Outliner.selected || []).forEach(element => {
			if (hasMergedData(element) && !result.includes(element)) result.push(element);
		});
		return result;
	}

	function snapshotCube(cube) {
		const faces = {};
		for (const key in cube.faces) {
			const face = cube.faces[key];
			faces[key] = face.getSaveCopy ? cloneData(face.getSaveCopy()) : {
				uv: face.uv.slice(),
				rotation: face.rotation || 0,
				texture: face.texture
			};
		}
		const parent = cube.parent;
		const parentArray = parent === 'root' ? Outliner.root : parent.children;
		let parentWorld = null;
		let parentOrigin = null;
		if (Format.bone_rig && parent instanceof Group && parent.mesh) {
			if (typeof parent.mesh.updateWorldMatrix === 'function') {
				parent.mesh.updateWorldMatrix(true, false);
			}
			let parentWorldMatrix = parent.mesh.matrixWorld.clone();
			if (Project.model_3d && Project.model_3d.matrixWorld) {
				parentWorldMatrix.premultiply(Project.model_3d.matrixWorld.clone().invert());
			}
			parentWorld = Array.from(parentWorldMatrix.elements);
			parentOrigin = [parent.origin[0], parent.origin[1], parent.origin[2]];
		}
		return {
			uuid: cube.uuid,
			name: cube.name,
			parentUuid: parent === 'root' ? null : parent.uuid,
			parentWorld,
			parentOrigin,
			index: parentArray.indexOf(cube),
			elementIndex: Project.elements.indexOf(cube),
			from: [cube.from[0], cube.from[1], cube.from[2]],
			to: [cube.to[0], cube.to[1], cube.to[2]],
			origin: [cube.origin[0], cube.origin[1], cube.origin[2]],
			rotation: [cube.rotation[0], cube.rotation[1], cube.rotation[2]],
			inflate: cube.inflate,
			stretch: [cube.stretch[0], cube.stretch[1], cube.stretch[2]],
			color: cube.color,
			visibility: cube.visibility,
			export: cube.export,
			shade: cube.shade,
			mirror_uv: cube.mirror_uv,
			autouv: cube.autouv,
			box_uv: cube.box_uv,
			uv_offset: [cube.uv_offset[0], cube.uv_offset[1]],
			faces
		};
	}

	function resolveSnapshotParent(snapshot, fallbackParent) {
		if (snapshot && snapshot.parentUuid) {
			const parent = OutlinerNode.uuids[snapshot.parentUuid];
			if (parent instanceof Group) return parent;
		} else if (snapshot && snapshot.parentUuid === null) {
			return 'root';
		}
		return fallbackParent || 'root';
	}

	function createCubeFromSnapshot(snapshot, targetParent, targetIndex) {
		const data = cloneData(snapshot);
		let uuid = data.uuid;
		if (uuid && OutlinerNode.uuids[uuid]) uuid = undefined;
		const cube = new Cube({
			name: data.name,
			from: data.from,
			to: data.to,
			origin: data.origin,
			rotation: data.rotation,
			inflate: data.inflate,
			stretch: data.stretch,
			color: data.color,
			visibility: data.visibility,
			export: data.export,
			shade: data.shade,
			mirror_uv: data.mirror_uv,
			autouv: data.autouv,
			box_uv: data.box_uv,
			uv_offset: data.uv_offset,
			faces: data.faces
		}, uuid);
		if (targetParent !== undefined && targetParent !== null) {
			const arr = targetParent === 'root' ? Outliner.root : targetParent.children;
			const index = typeof targetIndex === 'number' && targetIndex >= 0
				? Math.min(targetIndex, arr.length)
				: -1;
			cube.addTo(targetParent, index);
		} else {
			cube.addTo('root');
		}
		cube.init();
		cube.temp_data.cube_merge_element_index = data.elementIndex;
		return cube;
	}

	function reorderRestoredElements(created) {
		const records = [];
		created.forEach(cube => {
			const iNow = Project.elements.indexOf(cube);
			if (iNow !== -1) Project.elements.splice(iNow, 1);
			records.push({ cube, elementIndex: cube.temp_data.cube_merge_element_index });
			delete cube.temp_data.cube_merge_element_index;
		});
		records.sort((a, b) => {
			const ai = typeof a.elementIndex === 'number' ? a.elementIndex : Infinity;
			const bi = typeof b.elementIndex === 'number' ? b.elementIndex : Infinity;
			return ai - bi;
		});
		records.forEach(record => {
			const insertAt = typeof record.elementIndex === 'number' && record.elementIndex >= 0
				? Math.min(record.elementIndex, Project.elements.length)
				: Project.elements.length;
			Project.elements.splice(insertAt, 0, record.cube);
		});
	}

	function adjustBoundsForMesh(from, to, cube) {
		const halfSize = [
			Math.abs(to[0] - from[0]) / 2,
			Math.abs(to[1] - from[1]) / 2,
			Math.abs(to[2] - from[2]) / 2
		];
		const center = [
			(from[0] + to[0]) / 2,
			(from[1] + to[1]) / 2,
			(from[2] + to[2]) / 2
		];
		for (let i = 0; i < 3; i++) {
			from[i] = center[i] - (halfSize[i] + cube.inflate) * cube.stretch[i];
			to[i] = center[i] + (halfSize[i] + cube.inflate) * cube.stretch[i];
		}
	}

	function computeMeshBBox(mesh) {
		const min = [Infinity, Infinity, Infinity];
		const max = [-Infinity, -Infinity, -Infinity];
		for (const key in mesh.vertices) {
			const vertex = mesh.vertices[key];
			for (let i = 0; i < 3; i++) {
				min[i] = Math.min(min[i], vertex[i]);
				max[i] = Math.max(max[i], vertex[i]);
			}
		}
		if (!isFinite(min[0])) return { min: [0, 0, 0], max: [0, 0, 0] };
		return { min, max };
	}

	function getCommonAncestorParent(cubes) {
		const firstParent = cubes[0].parent;
		if (!Format.bone_rig) return firstParent;
		const parents = cubes.map(cube => cube.parent);
		if (parents.every(parent => parent === firstParent)) return firstParent;

		function getChain(node) {
			const chain = [];
			const visited = new Set();
			let current = node;
			while (current && current !== 'root' && !visited.has(current)) {
				visited.add(current);
				chain.push(current);
				current = current.parent || 'root';
			}
			chain.push('root');
			return chain;
		}

		const chains = parents.map(getChain);
		for (const candidate of chains[0]) {
			if (chains.every(chain => chain.includes(candidate))) return candidate;
		}
		return 'root';
	}

	function mergeCubesIntoCube() {
		const cubes = getMergeableCubeSelection();
		if (!cubes) return;

		const orderMap = getOutlinerOrderMap();
		cubes.sort((a, b) => {
			const ai = orderMap.has(a) ? orderMap.get(a) : Infinity;
			const bi = orderMap.has(b) ? orderMap.get(b) : Infinity;
			return ai - bi;
		});
		const first = cubes[0];
		if (!first) return;
		const targetParent = getCommonAncestorParent(cubes);
		const THREE_NS = typeof THREE !== 'undefined' ? THREE : window.THREE;
		if (!THREE_NS) return;

		const wasAnimated = !!(Format.bone_rig && Modes.animate);

		if (Format.bone_rig && typeof Canvas !== 'undefined' && typeof Canvas.updateAllBones === 'function') {
			Canvas.updateAllBones();
			if (Canvas.scene && typeof Canvas.scene.updateMatrixWorld === 'function') {
				Canvas.scene.updateMatrixWorld(true);
			}
		}

		const snapshots = cubes.map(snapshotCube);
		let targetOrigin = [0, 0, 0];
		let targetWorld;
		if (Format.bone_rig && targetParent instanceof Group) {
			if (targetParent.mesh && typeof targetParent.mesh.updateWorldMatrix === 'function') {
				targetParent.mesh.updateWorldMatrix(true, false);
				targetWorld = new THREE_NS.Matrix4().copy(targetParent.mesh.matrixWorld);
			} else {
				targetWorld = new THREE_NS.Matrix4();
			}
			targetOrigin = [targetParent.origin[0], targetParent.origin[1], targetParent.origin[2]];
		} else {
			if (Project.model_3d && typeof Project.model_3d.updateWorldMatrix === 'function') {
				Project.model_3d.updateWorldMatrix(true, true);
				targetWorld = new THREE_NS.Matrix4().copy(Project.model_3d.matrixWorld);
			} else {
				targetWorld = new THREE_NS.Matrix4();
			}
		}
		const invTarget = new THREE_NS.Matrix4().copy(targetWorld).invert();

		Undo.initEdit({ elements: cubes.slice(), outliner: true, selection: true });

		const mesh = new Mesh({
			name: 'merged_cubes',
			origin: targetOrigin.slice(),
			rotation: [0, 0, 0],
			vertices: [],
			color: first.color,
			visibility: first.visibility
		});
		mesh.origin.V3_set(targetOrigin);
		mesh.rotation.V3_set(0, 0, 0);

		const addFace = (cube, cubeFace, vertices) => {
			if (cubeFace.texture === null) return;
			const uvPoints = [
				[cubeFace.uv[0], cubeFace.uv[1]],
				[cubeFace.uv[2], cubeFace.uv[1]],
				[cubeFace.uv[2], cubeFace.uv[3]],
				[cubeFace.uv[0], cubeFace.uv[3]]
			];
			let rotation = cubeFace.rotation || 0;
			while (rotation > 0) {
				rotation -= 90;
				uvPoints.splice(0, 0, uvPoints.pop());
			}
			const uv = {
				[vertices[0]]: uvPoints[1],
				[vertices[1]]: uvPoints[0],
				[vertices[2]]: uvPoints[2],
				[vertices[3]]: uvPoints[3]
			};
			mesh.addFaces(new MeshFace(mesh, {
				vertices,
				uv,
				texture: cubeFace.texture
			}));
		};

		cubes.forEach(cube => {
			if (cube.box_uv && cube.preview_controller && typeof cube.preview_controller.updateUV === 'function') {
				cube.preview_controller.updateUV(cube);
			}
			if (cube.preview_controller && typeof cube.preview_controller.updateTransform === 'function') {
				cube.preview_controller.updateTransform(cube);
			}
			if (!cube.mesh) return;
			if (typeof cube.mesh.updateWorldMatrix === 'function') {
				cube.mesh.updateWorldMatrix(true, false);
			}
			const cubeWorld = new THREE_NS.Matrix4().copy(cube.mesh.matrixWorld);

			const adjustedFrom = [cube.from[0], cube.from[1], cube.from[2]];
			const adjustedTo = [cube.to[0], cube.to[1], cube.to[2]];
			adjustBoundsForMesh(adjustedFrom, adjustedTo, cube);
			for (let i = 0; i < 3; i++) {
				adjustedFrom[i] -= cube.origin[i];
				adjustedTo[i] -= cube.origin[i];
			}
			const corners = [
				[adjustedTo[0], adjustedTo[1], adjustedTo[2]],
				[adjustedTo[0], adjustedTo[1], adjustedFrom[2]],
				[adjustedTo[0], adjustedFrom[1], adjustedTo[2]],
				[adjustedTo[0], adjustedFrom[1], adjustedFrom[2]],
				[adjustedFrom[0], adjustedTo[1], adjustedTo[2]],
				[adjustedFrom[0], adjustedTo[1], adjustedFrom[2]],
				[adjustedFrom[0], adjustedFrom[1], adjustedTo[2]],
				[adjustedFrom[0], adjustedFrom[1], adjustedFrom[2]]
			];
			const vertexKeys = corners.map(corner => {
				const vec = new THREE_NS.Vector3().fromArray(corner);
				vec.applyMatrix4(cubeWorld);
				vec.applyMatrix4(invTarget);
				return mesh.addVertices(vec.toArray())[0];
			});
			const unused = vertexKeys.slice();
			const faceDefinitions = [
				['east', [1, 0, 3, 2]],
				['west', [4, 5, 6, 7]],
				['up', [1, 5, 0, 4]],
				['down', [2, 6, 3, 7]],
				['south', [0, 4, 2, 6]],
				['north', [5, 1, 7, 3]]
			];
			faceDefinitions.forEach(([direction, indices]) => {
				const vertices = indices.map(i => vertexKeys[i]);
				addFace(cube, cube.faces[direction], vertices);
				vertices.forEach(vkey => {
					const pos = unused.indexOf(vkey);
					if (pos !== -1) unused.splice(pos, 1);
				});
			});
			unused.forEach(vkey => {
				delete mesh.vertices[vkey];
			});
		});

		const baselineBox = computeMeshBBox(mesh);
		const baselineWorldMatrix = targetWorld.clone();
		if (Project.model_3d && Project.model_3d.matrixWorld) {
			baselineWorldMatrix.premultiply(Project.model_3d.matrixWorld.clone().invert());
		}
		if (targetParent === first.parent) {
			mesh.sortInBefore(first);
		} else {
			mesh.addTo(targetParent);
		}
		mesh.init();
		mesh[CUBE_DATA] = {
			version: 3,
			kind: 'mesh',
			baseline: {
				origin: targetOrigin.slice(),
				rotation: [0, 0, 0],
				min: baselineBox.min.slice(),
				max: baselineBox.max.slice(),
				world: Array.from(baselineWorldMatrix.elements),
				mapReady: true
			},
			cubes: snapshots
		};

		cubes.forEach(cube => cube.remove());

		unselectAllElements();
		(Group.multi_selected || []).slice().forEach(group => {
			if (group && typeof group.unselect === 'function') group.unselect();
		});
		mesh.markAsSelected();
		updateSelection();

		Undo.finishEdit(tr('cube_merge.undo.merge'), { elements: [mesh], outliner: true, selection: true });

		if (typeof Canvas !== 'undefined' && typeof Canvas.updateView === 'function') {
			Canvas.updateView({
				elements: [mesh],
				element_aspects: { geometry: true, uv: true, faces: true, transform: true },
				selection: true
			});
		}
		updateSelection();
		if (wasAnimated && typeof Animator !== 'undefined' && typeof Animator.preview === 'function') {
			Animator.preview();
		}
	}

	function mapSnapshotForCurrentCube(snapshot, data, mergedCube) {
		const result = cloneData(snapshot);
		const box = data.box;
		if (!box || !isZeroRotation(mergedCube.rotation)) return result;

		const unchanged = [0, 1, 2].every(i => (
			Math.abs(mergedCube.from[i] - box.from[i]) < 1e-6
			&& Math.abs(mergedCube.to[i] - box.to[i]) < 1e-6
		));
		if (unchanged) return result;

		for (let i = 0; i < 3; i++) {
			const oldSize = box.to[i] - box.from[i];
			const newSize = mergedCube.to[i] - mergedCube.from[i];
			const scale = Math.abs(oldSize) > 1e-9 ? newSize / oldSize : 1;
			const map = value => mergedCube.from[i] + (value - box.from[i]) * scale;
			result.from[i] = roundFloat(map(snapshot.from[i]));
			result.to[i] = roundFloat(map(snapshot.to[i]));
			result.origin[i] = roundFloat(map(snapshot.origin[i]));
		}
		return result;
	}

	function mapSnapshotsForCurrentMesh(snapshots, data, mergedMesh) {
		const copies = snapshots.map(cloneData);
		const baseline = data.baseline;
		if (!baseline) return copies;
		const THREE_NS = typeof THREE !== 'undefined' ? THREE : window.THREE;
		if (!THREE_NS) return copies;

		const currentBox = computeMeshBBox(mergedMesh);
		const boxUnchanged = [0, 1, 2].every(i => (
			Math.abs(currentBox.min[i] - baseline.min[i]) < 1e-6
			&& Math.abs(currentBox.max[i] - baseline.max[i]) < 1e-6
		));

		let localPosition = [mergedMesh.origin[0], mergedMesh.origin[1], mergedMesh.origin[2]];
		const parent = mergedMesh.parent;
		if (
			Format.bone_rig
			&& parent instanceof Group
			&& typeof parent.getTypeBehavior === 'function'
			&& parent.getTypeBehavior('use_absolute_position')
		) {
			localPosition = [
				localPosition[0] - parent.origin[0],
				localPosition[1] - parent.origin[1],
				localPosition[2] - parent.origin[2]
			];
		}
		const localPositionUnchanged = [0, 1, 2].every(i => Math.abs(localPosition[i]) < 1e-6);
		const rotationUnchanged = isZeroRotation(mergedMesh.rotation);
		if (boxUnchanged && localPositionUnchanged && rotationUnchanged) return copies;

		const scale = [1, 1, 1];
		const boxOffset = [0, 0, 0];
		for (let i = 0; i < 3; i++) {
			const oldSize = baseline.max[i] - baseline.min[i];
			const newSize = currentBox.max[i] - currentBox.min[i];
			scale[i] = Math.abs(oldSize) > 1e-9 ? newSize / oldSize : 1;
			boxOffset[i] = currentBox.min[i] - baseline.min[i] * scale[i];
		}

		const vertexMatrix = new THREE_NS.Matrix4();
		vertexMatrix.makeScale(scale[0], scale[1], scale[2]);
		vertexMatrix.setPosition(boxOffset[0], boxOffset[1], boxOffset[2]);

		const localMatrix = new THREE_NS.Matrix4();
		localMatrix.makeTranslation(localPosition[0], localPosition[1], localPosition[2]);
		if (!rotationUnchanged) {
			const rotation = mergedMesh.rotation;
			const order = (mergedMesh.mesh && mergedMesh.mesh.rotation && mergedMesh.mesh.rotation.order)
				|| Format.euler_order
				|| 'ZYX';
			const degToRad = Math.PI / 180;
			const euler = new THREE_NS.Euler(
				(rotation[0] || 0) * degToRad,
				(rotation[1] || 0) * degToRad,
				(rotation[2] || 0) * degToRad,
				order
			);
			localMatrix.multiply(new THREE_NS.Matrix4().makeRotationFromEuler(euler));
		}
		localMatrix.multiply(vertexMatrix);

		const baselineWorld = new THREE_NS.Matrix4();
		if (Array.isArray(baseline.world) && baseline.world.length === 16) {
			baselineWorld.fromArray(baseline.world);
		}
		const worldDelta = baselineWorld.clone()
			.multiply(localMatrix)
			.multiply(baselineWorld.clone().invert());

		const cubeRotationOrder = Format.euler_order || 'ZYX';
		const radToDeg = 180 / Math.PI;

		copies.forEach(copy => {
			const parentWorld = new THREE_NS.Matrix4();
			if (Array.isArray(copy.parentWorld) && copy.parentWorld.length === 16) {
				parentWorld.fromArray(copy.parentWorld);
			}
			let parentOrigin = [0, 0, 0];
			if (Array.isArray(copy.parentOrigin) && copy.parentOrigin.length === 3) {
				parentOrigin = copy.parentOrigin;
			} else if (copy.parentUuid && typeof OutlinerNode !== 'undefined') {
				const parentNode = OutlinerNode.uuids[copy.parentUuid];
				if (parentNode instanceof Group) {
					parentOrigin = [parentNode.origin[0], parentNode.origin[1], parentNode.origin[2]];
				}
			}
			const localDelta = parentWorld.clone().invert()
				.multiply(worldDelta)
				.multiply(parentWorld);

			const pointMatrix = new THREE_NS.Matrix4().makeTranslation(parentOrigin[0], parentOrigin[1], parentOrigin[2]);
			pointMatrix.multiply(localDelta);
			pointMatrix.multiply(new THREE_NS.Matrix4().makeTranslation(-parentOrigin[0], -parentOrigin[1], -parentOrigin[2]));

			const point = new THREE_NS.Vector3();
			point.set(copy.origin[0], copy.origin[1], copy.origin[2]).applyMatrix4(pointMatrix);
			const newOrigin = [roundFloat(point.x), roundFloat(point.y), roundFloat(point.z)];

			const linear = new THREE_NS.Matrix3().setFromMatrix4(localDelta);
			const e = linear.elements;
			const len0 = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
			const len1 = Math.sqrt(e[3] * e[3] + e[4] * e[4] + e[5] * e[5]);
			const len2 = Math.sqrt(e[6] * e[6] + e[7] * e[7] + e[8] * e[8]);
			const dot01 = e[0] * e[3] + e[1] * e[4] + e[2] * e[5];
			const dot02 = e[0] * e[6] + e[1] * e[7] + e[2] * e[8];
			const dot12 = e[3] * e[6] + e[4] * e[7] + e[5] * e[8];
			const det = linear.determinant();
			const uniformOrtho = len0 > 1e-9
				&& Math.abs(len0 - len1) < 1e-5
				&& Math.abs(len0 - len2) < 1e-5
				&& Math.abs(dot01) < 1e-5
				&& Math.abs(dot02) < 1e-5
				&& Math.abs(dot12) < 1e-5
				&& det > 0;

			const oldOrigin = [copy.origin[0], copy.origin[1], copy.origin[2]];
			const oldFrom = [copy.from[0], copy.from[1], copy.from[2]];
			const oldTo = [copy.to[0], copy.to[1], copy.to[2]];
			copy.origin = newOrigin;
			if (uniformOrtho) {
				const uniformScale = len0;
				copy.from = [
					roundFloat(newOrigin[0] + (oldFrom[0] - oldOrigin[0]) * uniformScale),
					roundFloat(newOrigin[1] + (oldFrom[1] - oldOrigin[1]) * uniformScale),
					roundFloat(newOrigin[2] + (oldFrom[2] - oldOrigin[2]) * uniformScale)
				];
				copy.to = [
					roundFloat(newOrigin[0] + (oldTo[0] - oldOrigin[0]) * uniformScale),
					roundFloat(newOrigin[1] + (oldTo[1] - oldOrigin[1]) * uniformScale),
					roundFloat(newOrigin[2] + (oldTo[2] - oldOrigin[2]) * uniformScale)
				];
				if (Array.isArray(copy.rotation)) {
					const invScale = 1 / uniformScale;
					const rotMat = new THREE_NS.Matrix4();
					rotMat.set(
						e[0] * invScale, e[3] * invScale, e[6] * invScale, 0,
						e[1] * invScale, e[4] * invScale, e[7] * invScale, 0,
						e[2] * invScale, e[5] * invScale, e[8] * invScale, 0,
						0, 0, 0, 1
					);
					const cubeEuler = new THREE_NS.Euler(
						(copy.rotation[0] || 0) * (Math.PI / 180),
						(copy.rotation[1] || 0) * (Math.PI / 180),
						(copy.rotation[2] || 0) * (Math.PI / 180),
						cubeRotationOrder
					);
					const cubeMatrix = new THREE_NS.Matrix4().makeRotationFromEuler(cubeEuler);
					const newRotation = new THREE_NS.Matrix4().multiplyMatrices(rotMat, cubeMatrix);
					const newEuler = new THREE_NS.Euler().setFromRotationMatrix(newRotation, cubeRotationOrder);
					copy.rotation = [
						roundFloat(newEuler.x * radToDeg),
						roundFloat(newEuler.y * radToDeg),
						roundFloat(newEuler.z * radToDeg)
					];
				}
			} else {
				['from', 'to'].forEach(key => {
					const value = copy[key];
					point.set(value[0], value[1], value[2]).applyMatrix4(pointMatrix);
					value[0] = roundFloat(point.x);
					value[1] = roundFloat(point.y);
					value[2] = roundFloat(point.z);
				});
			}
		});
		return copies;
	}

	function getRestoredSnapshotsForObject(mergedObject) {
		const data = mergedObject[CUBE_DATA];
		if (!data || !Array.isArray(data.cubes)) return [];
		if (mergedObject instanceof Cube) {
			return data.cubes.map(snapshot => mapSnapshotForCurrentCube(snapshot, data, mergedObject));
		}
		if (typeof Mesh !== 'undefined' && mergedObject instanceof Mesh) {
			return mapSnapshotsForCurrentMesh(data.cubes, data, mergedObject);
		}
		return data.cubes.map(cloneData);
	}

	function splitMergedCubes() {
		const mergedCubes = getMergedCubesToSplit();
		if (!mergedCubes.length) return;

		Undo.initEdit({
			elements: mergedCubes.slice(),
			outliner: true,
			selection: true
		});

		const restored = [];
		mergedCubes.forEach(mergedObject => {
			if (!hasMergedData(mergedObject) || !mergedObject.parent) return;
			const snapshots = getRestoredSnapshotsForObject(mergedObject);
			if (!snapshots.length) return;
			const fallbackParent = mergedObject.parent;
			const created = [];
			snapshots.forEach(snapshot => {
				const targetParent = resolveSnapshotParent(snapshot, fallbackParent);
				created.push(createCubeFromSnapshot(snapshot, targetParent, snapshot.index));
			});
			reorderRestoredElements(created);
			mergedObject.remove();
			created.forEach(cube => restored.push(cube));
		});

		if (restored.length) {
			unselectAllElements();
			restored.forEach(cube => {
				if (typeof cube.markAsSelected === 'function') cube.markAsSelected();
			});
		}

		Undo.finishEdit(tr('cube_merge.undo.split'), {
			elements: restored,
			outliner: true,
			selection: true
		});

		if (typeof Canvas !== 'undefined' && typeof Canvas.updateView === 'function') {
			Canvas.updateView({
				elements: restored,
				element_aspects: { geometry: true, uv: true, transform: true },
				selection: true
			});
		}
		updateSelection();
	}

	function flattenForExport() {
		if (flattening) return null;
		flattening = true;
		const cubeRecords = [];

		const mergedObjects = []
			.concat(Cube.all || [])
			.concat(typeof Mesh !== 'undefined' && Mesh.all ? Mesh.all : []);

		mergedObjects.filter(object => hasMergedData(object) && object.parent).forEach(mergedCube => {
			const parent = mergedCube.parent;
			const parentArray = parent === 'root' ? Outliner.root : parent.children;
			const index = parentArray.indexOf(mergedCube);
			if (index < 0) return;

			const snapshots = getRestoredSnapshotsForObject(mergedCube);
			if (!snapshots.length) return;

			const elementIndex = Project.elements.indexOf(mergedCube);
			const selectedIndex = Project.selected_elements.indexOf(mergedCube);
			const wasSelected = mergedCube.selected;

			const created = [];
			snapshots.forEach(snapshot => {
				const targetParent = resolveSnapshotParent(snapshot, parent);
				created.push(createCubeFromSnapshot(snapshot, targetParent, snapshot.index));
			});
			reorderRestoredElements(created);

			mergedCube.removeFromParent();
			const cubeElementIndex = Project.elements.indexOf(mergedCube);
			if (cubeElementIndex !== -1) Project.elements.splice(cubeElementIndex, 1);
			const cubeSelectedIndex = Project.selected_elements.indexOf(mergedCube);
			if (cubeSelectedIndex !== -1) Project.selected_elements.splice(cubeSelectedIndex, 1);
			mergedCube.selected = false;

			cubeRecords.push({
				cube: mergedCube,
				parent,
				index,
				elementIndex,
				selectedIndex,
				wasSelected,
				created
			});
		});

		if (!cubeRecords.length) {
			flattening = false;
			return null;
		}

		if (Format.bone_rig && typeof Canvas !== 'undefined' && typeof Canvas.updateAllBones === 'function') {
			Canvas.updateAllBones();
		}

		return function restoreFlattened() {
			cubeRecords.slice().reverse().forEach(record => {
				record.created.forEach(cube => cube.remove());
				record.cube.addTo(record.parent, record.index);
				if (record.cube.preview_controller && typeof record.cube.preview_controller.updateTransform === 'function') {
					record.cube.preview_controller.updateTransform(record.cube);
				}
				const elementInsert = record.elementIndex < 0
					? Project.elements.length
					: Math.min(record.elementIndex, Project.elements.length);
				Project.elements.splice(elementInsert, 0, record.cube);
				record.cube.selected = !!record.wasSelected;
				if (record.wasSelected && !Project.selected_elements.includes(record.cube)) {
					const selectedInsert = record.selectedIndex < 0
						? Project.selected_elements.length
						: Math.min(record.selectedIndex, Project.selected_elements.length);
					Project.selected_elements.splice(selectedInsert, 0, record.cube);
				}
			});

			if (Format.bone_rig && typeof Canvas !== 'undefined' && typeof Canvas.updateAllBones === 'function') {
				Canvas.updateAllBones();
			}
			flattening = false;
		};
	}

	function wrapCodecs() {
		if (typeof Formats === 'undefined') return;
		for (const id in Formats) {
			const format = Formats[id];
			const codec = format && format.codec;
			if (!codec || typeof codec.compile !== 'function') continue;
			if (format.id === 'free' || codec.id === 'project') continue;
			if (codec[CODEC_HOOK]) continue;

			const originalCompile = codec.compile;
			const wrappedCompile = function(...args) {
				const restore = flattenForExport();
				try {
					return originalCompile.apply(this, args);
				} finally {
					if (restore) restore();
				}
			};

			Object.defineProperty(codec, CODEC_HOOK, {
				value: true,
				configurable: true,
				enumerable: false,
				writable: true
			});
			codec.compile = wrappedCompile;
			wrappedCodecs.push({ codec, original: originalCompile, wrapped: wrappedCompile });
		}
	}

	function unwrapCodecs() {
		wrappedCodecs.forEach(({ codec, original, wrapped }) => {
			if (codec.compile === wrapped) codec.compile = original;
			try {
				delete codec[CODEC_HOOK];
			} catch (error) {}
		});
		wrappedCodecs = [];
	}

	function setupProperties() {
		if (!cubeDataProperty) {
			cubeDataProperty = new Property(Cube, 'object', CUBE_DATA, {
				default: null,
				exposed: false
			});
			cubeDataProperty.merge = function(instance, data) {
				if (data && data[CUBE_DATA] && typeof data[CUBE_DATA] === 'object') {
					try {
						instance[CUBE_DATA] = cloneData(data[CUBE_DATA]);
					} catch (error) {}
				}
			};
			cubeDataProperty.copy = function(instance, target) {
				if (instance && instance[CUBE_DATA] && Array.isArray(instance[CUBE_DATA].cubes)) {
					target[CUBE_DATA] = cloneData(instance[CUBE_DATA]);
				}
			};
		}
		if (!meshDataProperty && typeof Mesh !== 'undefined') {
			meshDataProperty = new Property(Mesh, 'object', CUBE_DATA, {
				default: null,
				exposed: false
			});
			meshDataProperty.merge = function(instance, data) {
				if (data && data[CUBE_DATA] && typeof data[CUBE_DATA] === 'object') {
					try {
						instance[CUBE_DATA] = cloneData(data[CUBE_DATA]);
					} catch (error) {}
				}
			};
			meshDataProperty.copy = function(instance, target) {
				if (instance && instance[CUBE_DATA] && Array.isArray(instance[CUBE_DATA].cubes)) {
					target[CUBE_DATA] = cloneData(instance[CUBE_DATA]);
				}
			};
		}
	}

	Plugin.register(PLUGIN_ID, {
		title: tr('cube_merge.title'),
		author: 'MarkPlay',
		description: tr('cube_merge.description'),
		about: tr('cube_merge.about'),
		version: '1.0.0',
		variant: 'both',
		icon: 'fa-cubes',

		onload() {
			if (typeof Group === 'undefined' || typeof Cube === 'undefined' || typeof Action === 'undefined') {
				if (typeof Blockbench !== 'undefined' && typeof Blockbench.showQuickMessage === 'function') {
					Blockbench.showQuickMessage(tr('cube_merge.message.old_version'), 4000);
				}
				return;
			}

			setupProperties();
			installPluginIcon();

			mergeCubeAction = new Action('cube_merge_into_cube', {
				name: tr('cube_merge.action.merge'),
				description: tr('cube_merge.action.merge.desc'),
				icon: 'fa-cubes',
				category: 'edit',
				condition: () => !!getMergeableCubeSelection(),
				click() {
					mergeCubesIntoCube();
				}
			});

			splitAction = new Action('cube_merge_split_back', {
				name: tr('cube_merge.action.split'),
				description: tr('cube_merge.action.split.desc'),
				icon: 'call_split',
				category: 'edit',
				condition: () => getMergedCubesToSplit().length > 0,
				click() {
					splitMergedCubes();
				}
			});

			if (Cube.prototype.menu && typeof Cube.prototype.menu.addAction === 'function') {
				Cube.prototype.menu.addAction(mergeCubeAction, '#outliner_control');
				Cube.prototype.menu.addAction(splitAction, '#outliner_control');
			}
			if (Group.prototype.menu && typeof Group.prototype.menu.addAction === 'function') {
				Group.prototype.menu.addAction(mergeCubeAction, '#outliner_control');
				Group.prototype.menu.addAction(splitAction, '#outliner_control');
			}
			if (typeof Mesh !== 'undefined' && Mesh.prototype.menu && typeof Mesh.prototype.menu.addAction === 'function') {
				Mesh.prototype.menu.addAction(splitAction, '#outliner_control');
			}

			if (typeof Toolbars !== 'undefined' && Toolbars.outliner && typeof Toolbars.outliner.add === 'function') {
				const alreadyAdded = Toolbars.outliner.children.some(item => (
					item === mergeCubeAction || item === mergeCubeAction.id || (item && item.id === mergeCubeAction.id)
				));
				if (!alreadyAdded) {
					let position = -1;
					try {
						position = Toolbars.outliner.children.findIndex(item => (
							item === 'add_group' || (item && item.id === 'add_group')
						));
					} catch (error) {}
					Toolbars.outliner.add(mergeCubeAction, position >= 0 ? position + 1 : undefined);
				}
			}

			wrapCodecs();
			Blockbench.on('select_project', wrapCodecs);
			Blockbench.on('new_project', wrapCodecs);
			Blockbench.on('select_format', wrapCodecs);
			Blockbench.on('load_project', wrapCodecs);
		},

		onunload() {
			Blockbench.removeListener('select_project', wrapCodecs);
			Blockbench.removeListener('new_project', wrapCodecs);
			Blockbench.removeListener('select_format', wrapCodecs);
			Blockbench.removeListener('load_project', wrapCodecs);
			unwrapCodecs();

			if (mergeCubeAction) {
				if (typeof Toolbars !== 'undefined' && Toolbars.outliner && typeof Toolbars.outliner.remove === 'function') {
					Toolbars.outliner.remove(mergeCubeAction);
				}
				if (Cube.prototype.menu && typeof Cube.prototype.menu.removeAction === 'function') {
					Cube.prototype.menu.removeAction(mergeCubeAction);
					if (splitAction) Cube.prototype.menu.removeAction(splitAction);
				}
				if (Group.prototype.menu && typeof Group.prototype.menu.removeAction === 'function') {
					Group.prototype.menu.removeAction(mergeCubeAction);
					if (splitAction) Group.prototype.menu.removeAction(splitAction);
				}
				if (typeof Mesh !== 'undefined' && Mesh.prototype.menu && typeof Mesh.prototype.menu.removeAction === 'function' && splitAction) {
					Mesh.prototype.menu.removeAction(splitAction);
				}
				mergeCubeAction.delete();
				mergeCubeAction = null;
			}
			if (splitAction) {
				splitAction.delete();
				splitAction = null;
			}
			if (cubeDataProperty) {
				cubeDataProperty.delete();
				cubeDataProperty = null;
			}
			if (meshDataProperty) {
				meshDataProperty.delete();
				meshDataProperty = null;
			}
		}
	});
})();
