# Une head.src.html + site.css + el bundle de React (bundle.html) en ../graba.html
import re, sys, pathlib
p = pathlib.Path(__file__).parent
b = (p/'bundle.html').read_text()
tw = re.search(r'<style>(.*?)</style>', b, re.S).group(1)
js = re.search(r'<script type="module">(.*?)</script>', b, re.S).group(1)
head = (p/'head.src.html').read_text().split('</head>')[0]
css = (p/'site.css').read_text()
out = f'{head}<style>\n{css}\n{tw}\n</style>\n</head>\n<body>\n<div id="root"></div>\n<script type="module">{js}</script>\n</body>\n</html>\n'
pathlib.Path(sys.argv[1]).write_text(out)
print(len(out))
