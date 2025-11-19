import { describe, expect, test } from '@jest/globals';
import { ln2json } from './index'

describe('ln2json tests', () => {
  it('((1 2)(3 4))', async () => {
    const source = '((1 2)(3 4))';
    const target = '[[[1,2],[3,4]]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('(1 2) (3 4)', async () => {
    const source = '(1 2) (3 4)';
    const target = '[[[1,2],[3,4]]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('1 2 3 4', async () => {
    const source = '1 2 3 4';
    const target = '[[1,2,3,4]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('1', async () => {
    const source = '1';
    const target = '[[1]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('(1)', async () => {
    const source = '(1)';
    const target = '[[1]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('((5 6)(7 8))', async () => {
    const source = '((5 6)(7 8))';
    const target = '[[[5,6],[7,8]]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it(`(5 6)
(7 8)`, async () => {
    const source = `(5 6)
(7 8)`;
    const target = '[[5,6],[7,8]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('(mama: (ma: m a)(ma: m a))', async () => {
    const source = '(mama: (ma: m a)(ma: m a))';
    const target = '[{"mama":[{"ma":["m","a"]},{"ma":["m","a"]}]}]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
  it('(parent: (child: a b)(child: c d))', async () => {
    const source = '(parent: (child: a b)(child: c d))';
    const target = '[{"parent":[{"child":["a","b"]},{"child":["c","d"]}]}]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });

  // Tests replicated from https://github.com/linksplatform/Protocols.Lino/blob/2bbdd4fd8849b62cc7fdee8082b62660b86e5283/csharp/Platform.Protocols.Lino.Tests/ParserTests.cs
  it('SingleLinkTest: (address: source target)', async () => {
    const source = '(address: source target)';
    const target = '[{"address":["source","target"]}]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });

  it('TwoLinksTest: (first: x y)(second: a b)', async () => {
    const source = '(first: x y)(second: a b)';
    const target = '[{"first":["x","y"]},{"second":["a","b"]}]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });

  it('ParseAndStringifyTest: (papa (lovesMama: loves mama))(son lovesMama)(daughter lovesMama)(all (love mama))', async () => {
    const source = '(papa (lovesMama: loves mama))(son lovesMama)(daughter lovesMama)(all (love mama))';
    const target = '[["papa",{"lovesMama":["loves","mama"]}],["son","lovesMama"],["daughter","lovesMama"],["all",["love","mama"]]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });

  it('ParseAndStringifyTest2: father (lovesMom: loves mom)son lovesMom daughter lovesMom all (love mom)', async () => {
    const source = 'father (lovesMom: loves mom)son lovesMom daughter lovesMom all (love mom)';
    const target = '[["father",{"lovesMom":["loves","mom"]},"son","lovesMom","daughter","lovesMom","all",["love","mom"]]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });

  it('BugTest1: (ignore conan-center-index repository) - test hyphen support', async () => {
    const source = '(ignore conan-center-index repository)';
    const target = '[["ignore","conan-center-index","repository"]]';
    expect(JSON.stringify(ln2json(source))).toBe(target);
  });
});