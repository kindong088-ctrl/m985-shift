"""Install the pinned, unmodified upstream Camp modules, not the bot server."""
import hashlib
import io
import tarfile
import urllib.request
from pathlib import Path

COMMIT = "3f70ccf079cf4c4b36ff33f53f84f80617c4790e"
CHECKSUMS = {
    "core/__init__.py": "01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b",
    "core/camp_api.py": "d8c4d2deb1cdd513be82013673f539601a3b18deda148b0b777aeedc30a42d40",
    "core/camp_auth.py": "50979fcd5ddfb90a1fc33bfe39c28514d8f3e874fcc98602970c1a6edb710ec7",
    "core/camp_client.py": "a9c2bfa3cd91871942f5f430b7ec15fc0946b0860495a87b73e88a190e3cec4c",
    "core/camp_crypto.py": "9b3ac3811f31cde25b6727824d75ccd1412fb91741127b03966de8c9368da7e3",
    "core/camp_login.py": "d26f75d725e874e19da3e48712bb32e585b22c5d2bee95fe4f75ec6b0c15457b",
    "core/camp_search.py": "4e99356de63fd9056c3adb5d5193eb7a845713a23d0923eed263978dd14de8b8",
    "core/heroes.py": "95556ebaed56082953ab9c6a68a2159881a70b765d823fa8938b41da30a1d1f3",
    "core/http.py": "b2ea6865f687e44aad81656dc993d864e481990805f5a979cb79fc71839d6a25",
    "core/login_protocol.py": "8a88223b4f4892184b3a53b9dc0ae3c57df6494c5cb37d6fbc3e4d5245c5f39e",
    "core/login_qq.py": "d3cd88806452f22812b5dd7edfce7019859749398131170d9e631512c0dd051d",
    "core/login_wechat.py": "e8ea8e2ddd22f68795f4127b6e1aa5446459251f73d519c59fbc04576feac454",
    "core/model_utils.py": "e27597905a89ab48e7f00c6bda8f09a08e1e295d61129f911d61dce2151b61c7",
    "core/models.py": "a9e3ee24234ba1af291a2958be9e1845e4bd4022a117914390eb80d1ab48386f",
    "core/models_battle.py": "4b4fd46c78b2869906c27cece7d4fcae785aa3798ad5344da6e4eda9d8f278c1",
    "core/models_detail.py": "0dfce4ac8b6c739e2e49a13f6c74751013d2d627137a962eac4df3c64b1fcfff",
    "core/models_player.py": "2b61abc31c8762111c6c120f06a058b0ff26d2dfc346a280207e088976d321f8",
    "core/models_replay.py": "76aa6e83771e24c07db8682a354e581d6932fda1055c3a8a96a6d837b3a93667",
    "core/rank.py": "849e03573674fce527ff691610945e3a7fe2f70e218b0e1af4e197a2a6462f4d",
    "core/replay_protocol.py": "36b872e402d6450181f9d29b1d24dab583ebbff09596b0a6f109bf00b61810b8",
    "core/xxtea.py": "3af995aa5361403e268eb12527851523a398be7000b7967be4716d3fbe19c5c6",
    "LICENSE": "f440d399276dcbd8a845dee6e873a54c1f59ff44b502b45f3bc9352224ed5789",
    "data/heroes.json": "5caa9f528e1b6473701e6e5cb86313ae911e5041f31bfbc8250e3b854fe492b1"
}
ROOT = Path("/opt/gok")
with urllib.request.urlopen("https://codeload.github.com/qsc20001102/astrbot_plugin_gok/tar.gz/" + COMMIT, timeout=60) as response:
    archive = response.read(8_000_000)
with tarfile.open(fileobj=io.BytesIO(archive), mode="r:gz") as tar:
    for filename, expected in CHECKSUMS.items():
        data = tar.extractfile("astrbot_plugin_gok-"+COMMIT+"/"+filename).read()
        if hashlib.sha256(data).hexdigest() != expected:
            raise ValueError("Unexpected source file: " + filename)
        out = ROOT / filename
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
